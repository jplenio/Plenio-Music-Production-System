# ADR-0004: Choose the lyrics ASR engine by measurement

- Status: accepted
- Date: 2026-09-25
- Design reference: D-04

## Context

Qwen3-ASR is recommended upstream but pins `transformers==4.57.6` while ComfyUI uses 5.x; faster-whisper installs cleanly.

## Decision

The default ASR engine is decided in Phase 4A by word error rate on real songs. Engines with conflicting dependencies run only in an isolated worker environment created by an explicit setup command.

## Consequences

No dependency conflicts in ComfyUI's environment; the worker protocol (`plenio.core.workers`) is built in Phase 2.

## Outcome (Phase 4A/4B, 2026-09-25)

- Phase 4A measured **faster-whisper large-v3** (host Python, worker process): WER 0.8-1.6 % on a produced pop vocal and 7.6-8.6 % on YuE2 takes over the vocal regions; it is the default.
- Phase 4B measured **Qwen3-ASR-1.7B** (`-hf` checkpoints, now `transformers` >= 5.13; run from an isolated `--target` package folder): lower WER on YuE2 takes (3.7-5.1 %), equal on the MiniMax material, 2-3x slower, section placement equal or slightly worse. Not shipped; a candidate engine once a managed isolated environment exists (yue2-cover-design.md §21.3).

## Revision (2026-10-22)

- **Owner's decision: Qwen3-ASR 1.7B with Qwen3-ForcedAligner 0.6B is the default engine**, faster-whisper large-v3 its fallback for the languages the aligner cannot time (and a choice in Transcribe Lyrics). The 4B measurements above stand: Qwen3 hears YuE2 takes better; the aligner was already the reference of the subtitle study.
- **No isolated environment after all**: instead of transformers >= 5.13 in a package folder, Plenio vendors the model's inference code from transformers 5.17 (`plenio/third_party/qwen3_asr`, `tools/vendor_qwen3_asr.py`: absolute imports, the few helpers older 5.x lack, three documented patches) and runs it on ComfyUI's transformers (5.5.4 here) in the existing ASR worker - the same words and word times as transformers 5.17 on a test song, nothing installed.

## Re-check (2026-12-15)

The models published since were compared again, for sung lyrics only. **Qwen3-ASR 1.7B stays the default** in every place that hears lyrics (Transcribe Lyrics, the lyrics subtitles of Export Release, Best Take); faster-whisper large-v3 stays the fallback. Nothing was downloaded or measured here for this: the numbers are the sources'.

| Model | Word error on songs | Why (not) |
|---|---|---|
| **Qwen3-ASR 1.7B** (in use, Apache-2.0, 4.1 GB) | English: 20.7 % on SSLD-200 (100 songs, the lowest), 20.5 % on Jam-ALT, each on separated vocals in pieces of about 30 s ([1]) | 30 languages, German among them; its aligner times the words; Plenio hears a song in pieces too (20 s) |
| HeartTranscriptor (Whisper medium trained on songs, Apache-2.0, 3.1 GB) | English: 21.8 % and 19.7 % in the same comparison ([1]); clearly better than Whisper in Chinese, Korean, Japanese ([2], its authors) | level in English; its card names five languages, German is not one; no comparison with Qwen3 in the others |
| Whisper large-v3 (the fallback, MIT) | English: 21.0 % and 22.3 % ([1]) | |
| Cohere Transcribe 2 (4 December 2026, Apache-2.0, 4.3 GB) | none published for singing | the lowest error on speech, 14 languages with word times in one model; needs transformers 5.27 (ComfyUI here: 5.5) or vendored code. **The candidate to measure next** |
| MOSS-Music 8B (Apache-2.0, 18 GB), MiMo-V2.5-ASR (MIT, 32 GB), ACE-Step Transcriber (MIT, 22 GB) | MOSS: 29-33 % on MUSDB18 (English); the others give no number for English songs | Chinese and English, or too large for a 16 GB card beside the song |

A new default needs a measurement on the same songs as before (this ADR's decision), which needs the model's files.

## Revision (2026-12-16)

**Cohere Transcribe 2 is the default engine**, Qwen3-ASR 1.7B with its aligner the fallback, faster-whisper large-v3 the last one. Measured on 67 sung YuE2 songs with the product's own worker ([report](../test-reports/2026-12-16-lyrics-asr.md)):

- **English** (40 songs, the language that counts most here): 10.7 % of the words wrong, Whisper 14.5 %, Qwen3-ASR 16.2 %; better than Qwen3 in 38 songs and worse in none. German, Spanish, Japanese, French, Italian, Portuguese and Arabic: the lowest error too, on one to four songs each.
- **Chinese stays with Qwen3-ASR** (25 against 44 %): the host sends it there, also when the language is only found by listening.
- It times the words itself, in one pass: none where nobody sings, none without a length. One model of 4.3 GB instead of two of 5.9 GB.
- **Its code is vendored** like Qwen3's (`plenio/third_party/cohere_asr`, `tools/vendor_cohere_asr.py`, from transformers 5.27.1), since ComfyUI's transformers does not know the model yet. Nothing is installed.
- **Each engine hands a song on** - a language it is not asked for, its model neither here nor to be had, a package missing - to the next, and the result says so. After an update without a connection Qwen3-ASR goes on hearing the lyrics.

Not measured: singers recorded in a studio (the songs are YuE2's), Dutch, Polish, Greek and Vietnamese.

[1]: https://www.diva-portal.org/smash/get/diva2:2090114/FULLTEXT01.pdf "E. Edgren, Adapting ASR Models for Automatic Lyric Transcription, 2026, tables 4.4 and 4.6"
[2]: https://arxiv.org/abs/2601.10547 "HeartMuLa, table 20"
