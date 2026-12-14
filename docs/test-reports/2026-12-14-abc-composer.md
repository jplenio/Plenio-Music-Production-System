# ABC composer: ACE writes the score, YuE2 performs it (2.5) - 2026-12-14

Evidence labels: **rendered** (a real run on the GPU through Song API v2), **measured** (numbers from those runs:
`nvidia-smi` every 0.5 s on the card, the records' `plenio.timings/1`, ComfyUI's console), **tested** (contract
tests with a stand-in for ACE). Nothing here was **listened to**: no claim about how a hybrid song sounds.

## Host

| Item | Value |
|---|---|
| ComfyUI | v0.48.0-25-ge9046258e (has ACE Music v1 Flash's nodes), PyTorch 2.9.1+cu130, Python 3.12.9 |
| GPU | one RTX 5060 Ti 16 GB (16 284 MB), the only job on it; the other card untouched |
| Models | YuE2-3B, Gemma 4 12B (writer), Flux.2 (cover art), `ace_music_v1_flash_int8_convrot.safetensors` |
| Server | `tools/dev_server.py --gpu`, offline (`PLENIO_OFFLINE=1`), ComfyUI's default memory management (dynamic VRAM loading) |
| Brief | invented: "a warm indie pop song about a night train crossing a snowy valley", short (about 1:30), the template's other defaults (cover art on) |

## Coverage: every YuE2 score path

| Workflow | Where the score comes from | ABC composer |
|---|---|---|
| *1 · YuE2 · Song* | YuE2 Plan block (first plan, and the second plan *Match Song Form* asks for) | yes - both plans |
| Recipes *A series from a list of briefs*, *A song with stems for a DAW*, *The same lyrics in three genres*, *Two music models from one brief* | the same YuE2 Plan block | yes (the block's input, default YuE2) |
| *2 · YuE2 · Cover* | SheetSage transcription of the recording | no - the cover keeps the original's melody |
| *5 · YuE2 · DAW* | the DAW sheet | no - the score is the DAW's |
| A score approved or edited in the Song Sheet, a new take, planning off | the kept score | neither composer runs |
| *6/7/8 · ACE Flash* | ACE Music v1 Flash, rendered by ACE | unchanged (no ABC composer node; templates 6-8 and the three ACE blocks byte-identical to `8864175`, before this work) |

## Laziness (tested and measured)

- Contract tests (`tests/contract/test_abc_composer.py`, on ComfyUI 0.41.0 and on the ACE host): with YuE2, ACE is
  called 0 times; with ACE, once per plan and YuE2's planner is not asked for; the second plan uses the same composer
  with the next seed.
- ComfyUI's console, in the runs below: the YuE2 song, the new take and the cover load nothing of ACE (0 lines naming
  ACE). Each hybrid score loads `AceMusicFlashTextEncoder` once (4 439 MB staged) and its KV caches - no ACE
  diffusion model and no ACE VAE - and Plenio's line follows: *text encoder left the graphics card (1 model(s)
  unloaded)*, before `YuE2TEModel_` and `YuE2` are loaded.

## Runs (rendered, measured)

"Before ACE" and "after release" are the free memory ComfyUI reports at Plenio's two console lines (ComfyUI keeps
other models staged, so the free memory before ACE depends on what ran before). Peak is the card's highest use in
the job; it is set by the writer and the cover art, not by the score.

| Run | Composer | State | Result | Job seconds | 4 · SCORE seconds | Peak MiB | Free before ACE → after release (MiB) |
|---|---|---|---|---|---|---|---|
| Stock song | YuE2 | cold (fresh server) | succeeded, FLAC | 195.1 | 21.1 | 15 487 | ACE not loaded |
| Hybrid song, score review, approved unchanged | ACE | warm (after the stock song) | succeeded, FLAC | 52.6 to the stop + 114.4 after Approve | (in the stop) | 15 883 | not logged (line added after this run) |
| New take of the hybrid song | kept score | cold (restarted server) | succeeded | 110.8 | 0.0 | 15 338 | ACE not loaded |
| Hybrid instrumental | ACE | warm | succeeded, `[instrumental]`, vocal voice silent | 99.7 | - | 15 991 | 1 072 → 3 694 |
| Cover of the hybrid song (its score transcribed) | none (cover) | warm | succeeded | 262.2 | 28.1 | 15 900 | ACE not loaded |
| Cancelled while ACE wrote the plan | ACE | warm | cancelled | - | - | 15 826 | 1 068 → 3 619, then *Processing interrupted* |
| 3 hybrid songs in a row, 1 | ACE | warm | succeeded | 176.2 | 12.1 | 15 865 (all three) | 1 068 → 3 692 |
| 3 hybrid songs in a row, 2 | ACE | warm | succeeded | 165.3 | 17.3 | | 6 029 → 6 029 |
| 3 hybrid songs in a row, 3 | ACE | warm | succeeded | 171.0 | 14.9 | | 1 066 → 3 690 |
| Hybrid instrumental, `--reserve-vram 6` | ACE | cold | succeeded | 99.4 | 19.5 | 15 487 | 5 703 → 9 563 |

Delta of the release (free memory after minus before, MiB): +2 622, +2 551, +2 624, 0, +2 624, +3 860. In the second
of the three repeated songs ComfyUI had room before ACE loaded, so nothing was evicted for it and the free memory
was the same after the release. No run grew from song to song: the three repeated songs end each score with the
same free memory, and the card was at 2 040 MiB after the third.

What the runs show:

- **The YuE2 path loads nothing of ACE** (console), and its score stage is YuE2's planner (21 s cold).
- **The hybrid path loads only ACE's text side** and releases it before YuE2 is loaded - on success, and on a
  cancel during ACE's generation (the `finally` of `host.ace_compose` runs before ComfyUI reports the interrupt).
- **ACE's score is not slower than YuE2's** in these runs: 12-17 s warm against 21 s for YuE2's planner cold - one
  brief, not a benchmark; the release benchmark (`bench-2.5.0`) keeps the YuE2 default.
- `--reserve-vram 6` does not lower the observed peak: the writer and the cover art set it, and ComfyUI frees
  memory for them as before.

## Provenance (rendered)

The hybrid song's record has `reports[…].data.song_form.composer`: composer *ACE Music v1 Flash*, engine
`ace_music_flash`, the plan seed, the planned length (90 s for *short*), ACE's plan and the model's identity
(text encoder, tokenizers' hashes, checkpoint), and `licences` has ACE Music v1 Flash's Community License next to
YuE2's CC BY-NC 4.0.

## Not done here

- **Not listened to.** Whether ACE's scores suit YuE2's voice better or worse is the owner's to hear.
- A ComfyUI without ACE's nodes and a missing checkpoint are covered by contract tests and the System Check, not by
  a run.
- Only one card size (16 GB) was measured.
