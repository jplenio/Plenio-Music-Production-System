# Performance presets and ACE as the default ABC composer (2.5) - 2026-12-14

Evidence labels: **rendered** (a whole song through Song API v2 on the GPU), **measured** (numbers from a run on the
GPU), **tested** (unit, contract and browser-free frontend tests), **estimate** (worked out from measured numbers,
not run). Nothing here was **listened to**.

## What changed

- *1 · YuE2 · Song* (and the recipes on the *YuE2 Plan* block) let **ACE Music v1 Flash write the score** by
  default; YuE2 renders the audio as before. Where ACE Music is not set up (no checkpoint, or ComfyUI 0.48.2 and
  older) YuE2 writes the score, with a yellow line and the reason in the record. API v1 keeps YuE2's score.
- The Song Brief has **ABC loop (ACE)** (`abc_loop`, 1-6, default 3) and **YuE2 steps** (`yue2_steps`, 8-100,
  default 32); the Cover Brief has *YuE2 steps*. They reach ACE's `loop_depth` and the three KSamplers of the
  *YuE2 Render* / *YuE2 Takes* blocks.
- **Performance presets** replace 2.0's six presets in the templates, the Player and the API's list:

| Preset | ABC loop | YuE2 steps | Lyrics fidelity | HQ mastering |
|---|---|---|---|---|
| Draft | 1 | 16 | standard | off |
| Standard | 3 | 32 | standard | off |
| High Quality | 3 | 48 | high - best of 2 takes | off |
| Ultra (experimental) | 4 | 64 | highest - best of 3 takes | on |

## ACE's score by ABC loop (measured)

One RTX 5060 Ti 16 GB, the only job on it; ComfyUI's `AceMusicFlashGenerateABC` called directly (the same call as
`host.ace_compose`) with `ace_music_v1_flash_int8_convrot.safetensors`, one invented caption and invented lyrics,
seed fixed, `torch.inference_mode()`. Peak is `torch.cuda.max_memory_allocated` / `max_memory_reserved` of the
process, the larger of both lengths. Raw data: [`data/2026-12-14-ace-loop.json`](data/2026-12-14-ace-loop.json).

| ABC loop | 90 s song: seconds | 180 s song: seconds | Peak allocated MiB | Peak reserved MiB |
|---|---|---|---|---|
| 1 | 25.2 | 42.6 | 4 655 | 4 824 |
| 2 (ComfyUI's default) | 31.5 | 54.4 | 4 704 | 4 824 |
| 3 (Standard) | 37.9 | 69.7 | 4 748 | 4 824 |
| 4 (Ultra) | 49.5 | 81.3 | 4 794 | 4 824 |

- **The loop costs time, not memory:** from 1 to 4 the peak grows by 139 MiB (3 %), the time about 2x.
- Loading the checkpoint took 1.4 s (warm file cache); the process held about 4.5 GB of RAM after it (RSS).
- These scores were long (about 100 bars for 90 s). In the whole-song runs of
  [the ABC composer report](2026-12-14-abc-composer.md) the score stage took 12-17 s warm at loop 2: the numbers
  here are for comparing loops, not a song's time.
- **Estimate:** *Standard* (loop 3) writes the score about 20 % slower than ComfyUI's default loop 2 (37.9 s
  against 31.5 s above); *Draft* about 20 % faster.

## Two songs with the new defaults (rendered, measured)

The same GPU, `tools/dev_server.py --gpu` on ComfyUI with ACE Music's nodes, offline; *1 · YuE2 · Song* through
Song API v2 with an invented brief (a warm indie pop song about a night train, short) and no other field: the
template's defaults, and then the *Draft* preset's two fields. Stage seconds from the records' `plenio.timings/1`;
peak is the card's highest use sampled every 0.5 s by `nvidia-smi` (the writer and the cover art set it).

| Run | ABC composer, loop | YuE2 steps | ACE scores written | 4 · SCORE s | 5 · RENDER s | Job s | Peak MiB |
|---|---|---|---|---|---|---|---|
| Defaults (nothing set) | ACE Music v1 Flash, 3 | 32 | 2 (*Match Song Form* asked for a second plan) | 37.6 | 31.4 | 236.0 | 15 600 (sampling partly lost) |
| *Draft* (`abc_loop` 1, `yue2_steps` 16) | ACE Music v1 Flash, 1 | 16 | 1 | 14.6 | 21.2 | 206.8 | 15 789 |

- Both succeeded with a FLAC, cover art and subtitles. The record says *ACE Music v1 Flash* with `loop` 3 and 1;
  the console says *loop 3* twice and *loop 1* once; the prompt's three KSamplers take their steps from the brief.
- One song each, two different songs (the writer's own): not a benchmark of the presets.
- The first run's VRAM sampler stopped after 21 s (a failed `nvidia-smi` call); its peak is from the remaining
  samples only.

## YuE2 steps (not measured apart)

The steps are the KSampler's: the sampler's time grows about in proportion (an **estimate**; not measured here),
its memory does not. The release bench (`2026-12-14-bench-2.5.md`) ran at 32 steps, the *Standard* preset.

## Smaller cards

Not measured on a card smaller than 16 GB. What the measurements say: ACE's score stage peaked at about
4.7-4.8 GB, whatever the loop, and is released before YuE2 loads (measured in the ABC composer report), so the
score and the render never share the card; a whole song's peak was set by the writer and the cover art. On a card
where ACE's text side does not fit beside what ComfyUI keeps loaded, ComfyUI's memory management moves weights to
RAM (slower). Where ACE is not set up at all, YuE2 writes the score as before - no 6.9 GB download is needed to make
a song.

## Tests

- Unit: `tests/unit/test_presets.py` (the four presets set the quality only, the templates are *Standard*, the API
  documents the same four), `tests/unit/test_song_api.py` (v1's field list unchanged; v1 pins YuE2; the request
  makes the prompt ComfyUI's frontend makes), `tests/workflows/test_graphs.py`, `tests/unit/test_blocks.py`.
- Frontend: `tests/playerShowpiece.test.ts` (*(modified)*, what a preset sets, quality-only own presets),
  `tests/setupModel.test.ts` (the node's title).
- Prompt fixtures `tests/fixtures/song_api/yue2-*.json` made again by ComfyUI's frontend
  (`tools/frontend_prompts.mjs`).

## Not done here

- **Not listened to:** whether loop 3 or 4 and 48 or 64 steps sound better than loop 2 and 32 steps.
- Only one card size (16 GB) measured.
