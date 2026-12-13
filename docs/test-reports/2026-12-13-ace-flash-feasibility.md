# ACE Music v1 Flash: feasibility (2.5, milestone A) - 2026-12-13

Evidence labels: **rendered** (a real run on the GPU), **measured** (numbers from those runs), **simulated**
(unit tests with invented scores). Nothing here was **listened to** yet.

## Host

| Item | Value |
|---|---|
| ComfyUI | v0.48.0-22-g6e6edc661 (has `AceMusicFlashGenerateABC`, `TextEncodeAceMusicFlash`, `EmptyAceMusicFlashLatentAudio`; `SampleAceMusicFlash` is deprecated) |
| Tokenizer | `comfy.text_encoders.ace_music_flash.AceMusicFlashTokenizer` |
| Checkpoint | `ace_music_v1_flash_int8_convrot.safetensors` (6 916 029 163 bytes) |
| Plenio | 2.0.4 (`854426b`) |
| GPU | one RTX 5060 Ti 16 GB |
| Stock template | `audio_ace_music_flash.json` of the installed template package: one seed for ABC, encoder and sampler; *use supplied plan* with both outputs of Generate ABC connected; KSampler 15 steps, CFG 1, ab3, simple |

Live schema: `plan_mode` is a DynamicCombo (`generate` with `plan_*` sampling, `use supplied plan` with
`plan`); in API format `"plan_mode": "use supplied plan", "plan_mode.plan": <text or link>`. The encoder's
inputs in order: clip, caption, lyrics, duration, seed, use_abc, plan_mode, abc, music_*, abc_*, loop_depth.

## Native baseline (rendered, measured)

Invented lyrics (two sections, English), caption of one line, duration 40 s, seed 42 everywhere:

| Run | Input to the encoder | Result |
|---|---|---|
| 1 | stock chain (Generate ABC -> Generate Music) | 58.2 s incl. model load; 48 kHz stereo, 39.92 s (998 frames, ended before 40 s), peak 0.926, all samples finite |
| 2 | run 1's ABC and plan supplied as text (no Generate ABC) | **sample for sample identical** to run 1 (14.0 s) |
| 3 | as run 2, the ABC without its final blank line | different audio (max. sample difference 1.31) |

So a supplied (approved) score and plan reach the music model exactly as in the stock graph, and the bytes of
the score matter, down to its last line break. The score of run 1 lasts 42.0 s at its tempo, longer than the
40 s render: the truncation case Plenio has to report.

## Score dialect (rendered, measured on five scores)

Five generations (English pop, German ballad with umlauts, instrumental funk, 3/4 waltz, a caption-less run):
every score is the **native two-voice ABC that YuE2 writes** (`X:1`, blank `T:`, `M:`, `L:1/32`,
`Q:1/4=`, the two `V:` lines, `K:`, `% section` comments, one to four bars per line, `Z` rests, chords in
Vocal only). The one difference: every score ends with a blank line (`|\n\n`), which the upstream parser
refuses (`expected V: Vocal`). With one final line break, all five pass the upstream parser, the score model,
`analyze` and the editor's operations unchanged.

Edit proof (measured on the five scores, simulated in `tests/unit/test_ace_plan.py`): one `set_pitch` (+2
semitones) and one `set_chord` change exactly four events (one note out and in, one chord out and in), at most
two lines of text, every other byte unchanged; the native ending is restored on the way out.

## Plan (rendered)

Plans are YAML mappings with `bpm`, `caption` (a long production caption the model writes from the user's
caption), `duration`, `keyscale` (spelled `B♭ minor`), `timesignature` (beats per bar only: `2` for 2/4),
and `language` in three of five (`de`, `unknown` for the instrumental). The plan and the score disagree often:
tempo 71/72, 125/128, 176/90 (half time), and once `E♭ major` against `K:Em`. The music model reads tempo,
metre and key from the plan, so Plenio shows these differences and reconciles only on request.

## Decisions

- Engine id `ace_music_flash` (the casing of `minimax_music3`); distinct from ACE-Step.
- Adapter (`plenio/core/ace_plan.py`): `abc_in` keeps one final line break; `abc_out` gives the encoder the
  native blank line back and refuses a blank score. Nothing else is translated.
- The vendored parser stays unchanged.

## Template run (rendered, measured; not listened)

"6 · ACE Flash · Song" through Song API v2 on GPU 1 (16 GB): plan and score written (81 s), stopped at the score review,
approved unchanged, rendered (42.4 s) and finished (92.2 s); 216.9 s in all. 48 kHz stereo, 107.6 s of a planned
113.5 s (the plan's duration is a limit: ACE ended earlier), finite samples; master -14.0 LUFS, -1.2 dBTP, LRA 9.5;
82 % of the written words heard by the lyrics ASR; peak VRAM 1.65 GiB in the record's timings. The record carries
the ACE licence with its attribution.

## Sound: sampling steps (rendered, measured; listening pending)

One invented German folk score and plan, supplied, 30 s, the same seeds; only the sampler's steps changed (15, the
native setting, against 20). ComfyUI reused the cached conditioning for the second render (6.0 s against 16.1 s), so
the comparison isolates the sampler. Both: 48 kHz stereo, finite, -14.93 / -14.92 LUFS (within 0.01 LU, no level
matching needed), LRA 6.1 LU, the same share of energy above 8 kHz (0.71 / 0.72 %) and 12 kHz (0.024 %); their
difference is 22.6 dB below the music. The raw decode reaches full scale (sample peak 0 dBFS, true peak +0.1 dBTP);
the master stage brings it under its ceiling. **Decision: 15 steps stay** - 20 shows no measured advantage and costs a
third more sampling. A blind pair (A/B, key apart) is kept locally for a listener; spectral figures cannot certify
natural sound.

## Lyrics ASR (decision)

The default stays: Qwen3-ASR 1.7B with the forced aligner, faster-whisper large-v3 as the fallback (ADR-0004). It
heard 82 % of the written words of the ACE take above and gave its subtitles their timing; no candidate was measured
against it on ACE material, so no new ASR dependency is added (the plan's rule: a winner only by measurement).

## Open

- Listening comparison of an edited phrase against its reference (not listened).
- A SheetSage2 score (cover path) through the same encoder input (not rendered yet).
- Restart and stale-review checks run with the generated templates (milestone B).
