# How much memory the music models need - 2026-12-22

Plenio chose a model's file by thresholds that were estimates from file sizes. Each was tried with a whole song: writer,
score, singing, mastering, cover art.

**How.** One graphics card, an RTX 5060 Ti with 16 GB, held to less: PyTorch's allocator limited to the size given and
ComfyUI told to reserve the rest (`--reserve-vram`). ComfyUI 0.49.0, Plenio at the 2.5.2 release candidate, length
*standard (about 3:00)*, one run each, while other programs used the processor. A real card of that size was not at hand:
it is slower or faster, and Windows takes a part of its memory. Below 6 GB nothing was tried. Nothing was compared by
ear.

## YuE2

Seconds per second of song; *tokens* is `YuE2GenerateMusic`, *decoder* its sampler.

| File | Held to | Song | Tokens | Decoder | Whole run |
|---|---|---|---|---|---|
| int8 | 6 GiB | 3:20 | 0.19 | 0.15 | 187 s |
| int8 | 8 GiB | 2:59 | 0.19 | 0.14 | 171 s |
| int8 | 16 GiB | 3:27 | 0.20 | 0.16 | 168 s |
| bf16 | 8 GiB | 3:09 | 0.29 | 0.21 | 213 s |
| bf16 | 10 GiB | 3:27 | 0.30 | 0.23 | 256 s |
| bf16 | 12 GiB | 3:10 | 0.32 | 0.22 | 260 s |
| bf16 | 16 GiB | 3:00 | 0.29 | 0.22 | 183 s |

Both files run at their full speed at every size tried. bf16 takes about half as long again as int8.

**ACE Music v1 Flash as the ABC composer** ran with int8 YuE2 on 6 and 8 GiB and with bf16 on 12 (35 to 40 s for the
score).

## ACE Music v1 Flash

Template 6, a song of 3:00: 190 s held to 6 GiB, 171 s held to 8.

## MiniMax Music 3

| Files | Held to | Song | Text encoder | Sampler | Decoding | Whole run |
|---|---|---|---|---|---|---|
| fp16, decoded at once | 16 GiB | 3:08 | 174 s | 247 s | 93 s | 625 s |
| int8, decoded at once | 16 GiB | 3:13 | 180 s | 116 s | 88 s | 501 s |
| int8, in tiles | 16 GiB | 3:19 | 188 s | 121 s | 17 s | 456 s |
| int8, in tiles | 8 GiB | 3:37 | 593 s | 130 s | 18 s | 856 s |
| fp16, in tiles | 12 GiB | 3:33 | 197 s | 278 s | 17 s | 586 s |

- **Decoding at once** asked for more than the card has: ComfyUI's peak was 21 GiB, the difference in the computer's
  memory. In tiles of 1536 it needs 3.6 GiB. On its own, with a made-up latent of 60 s: 4.7 s in tiles, 13.5 s at once,
  the results -63 dB apart.
- **The text encoder** needs about 12 GB. On 8 it runs, three times as long.
- **fp16 takes about twice as long as int8** in the sampler, on 12 GiB as on 16.

## What changed

| File | Full speed from, before | Now | Proposed by *balanced* |
|---|---|---|---|
| YuE2 int8 | 9 GB (estimate) | 6 GB | wherever bf16 is not |
| YuE2 bf16 | 20 GB (estimate) | 8 GB | from 20 GB, as before: it asks for time, not memory; below, only where it is the one installed |
| ACE Music v1 Flash int8 | 12 GB (estimate) | 6 GB | - |
| MiniMax fp16 | 15.5 GB (estimate) | 11.5 GB | from 15.5 GB, as before |
| MiniMax int8, text encoder | 7.5 and 11.5 GB (estimates) | the same, measured | - |

**Open:** whether MiniMax's int8 file sounds as good as fp16. If it does, it is the better proposal on a 16 GB card: two
minutes less per song.
