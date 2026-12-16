# The lyrics ASR: Cohere Transcribe 2, Whisper and Qwen3-ASR on sung songs - 2026-12-16

Evidence labels: **measured** (every number below, with the product's own ASR worker on rendered songs). Nothing was
**listened to**: whether a word that differs was sung wrong or heard wrong is not separated.

## Result

**Cohere Transcribe 2 is the new default** wherever lyrics are heard (Transcribe Lyrics, Best Take, the lyrics subtitles
of Export Release). On 40 English songs it gets 10.6 % of the words wrong, Whisper large-v3 14.5 % and Qwen3-ASR, the
default until now, 16.2 %; it is also the fastest, and it never put a word where nobody sings. **Chinese goes to
Qwen3-ASR**, which hears it clearly better. Qwen3-ASR and faster-whisper stay as fallbacks.

## Material and method

| Item | Value |
|---|---|
| Songs | 67 songs rendered by YuE2, each with its written lyrics: 40 English, 4 each in German, Spanish, Japanese and Chinese, 2 each in French, Italian, Arabic and Korean, 1 Portuguese, 2 Hindi. Drawn at random; songs whose take an ASR had chosen (Best Take) were left out, so no engine is favoured |
| Engines | Cohere Transcribe 2 (2B, bfloat16), Qwen3-ASR 1.7B with Qwen3-ForcedAligner 0.6B, faster-whisper large-v3 |
| Path | `plenio.workers.asr`: Cohere in pieces of at most 30 s, Qwen3 of 20 s, with 1.5 s of their neighbours; Whisper the whole song |
| Host | one RTX 5060 Ti 16 GB, PyTorch 2.9.1, transformers 5.5.4 |
| Reference | the written lyrics. Where the singer left them, every engine pays: compare the engines, not the numbers with other studies' |
| Tool | `tools/studies/asr_songs.py` (`run`, `compare`); Chinese was counted with traditional and simplified characters as one |

## Words

Share of wrong words (substituted, missing and added; characters in Japanese, Korean and Chinese), the language given:

| Language | Songs | Cohere Transcribe 2 | faster-whisper large-v3 | Qwen3-ASR 1.7B |
|---|---|---|---|---|
| **English** | 40 | **10.7 %** (language detected: 10.6 %) | 14.5 % | 16.2 % (detected: 14.3 %) |
| German | 4 | **18.7 %** | 23.5 % | 30.7 % |
| Spanish | 4 | **16.8 %** | 18.3 % | 21.9 % |
| Japanese | 4 | **15.0 %** | 32.4 % | 17.6 % |
| French | 2 | **2.5 %** | 18.3 % | 7.1 % |
| Italian | 2 | **25.0 %** | 32.2 % | 35.3 % |
| Portuguese | 1 | **1.5 %** | 2.2 % | 9.6 % |
| Arabic | 2 | **16.6 %** | 39.5 % | 51.6 % |
| Korean | 2 | 24.1 % | **20.4 %** | 48.3 % |
| Chinese | 4 | 44.2 % | 41.3 % | **25.0 %** |

- English, song by song (language detected): better than Qwen3-ASR in 34 of 40 and worse in 3; with the language given to
  Qwen3, better in 38 and worse in none; better than Whisper in 32 and worse in 7. The gap to Qwen3 (given) is 5.6
  points, 95 % interval 4.3 to 7.2 (bootstrap over the songs); to Whisper 4.0 points, 2.6 to 5.6.
- The other languages are small samples: they say which engine to prefer, not by how much. Two songs in Korean are not
  enough to send Korean to Whisper.
- Not measured: Dutch, Polish, Greek and Vietnamese, which Cohere's model card lists. Qwen3's aligner knows none of them, so
  they went to Whisper before.
- Qwen3 without the language heard the Japanese songs as English (87 % wrong).

## Times

| | Cohere Transcribe 2 | Qwen3-ForcedAligner | faster-whisper |
|---|---|---|---|
| Words where nobody sings, heard in the mix (12 songs, the separated vocals as the reference) | **0.0 %** | 3.9 % | 1.1 % |
| The same, heard in the vocal stem | **0.0 %** | 1.7 % | - |
| A word starts within 0.15 s of a voice onset (mix; 301 onsets) | **61 %** | 51 % | 36 % |
| Words of no length (English) | **0** of 6 950 | 1 122 of 7 126 | 45 of 7 082 |
| Word start more than 1 s from Whisper's (English) | 10.1 % | 17.0 % | - |
| Word start more than 3 s from Whisper's (English) | 0.8 % | 3.1 % | - |

Cohere's word starts differ from the aligner's by 0.02 s in the median, so the subtitles use them as they are, as they
used the aligner's.

## Lines

Cohere writes several sung lines as one sentence with commas between them. A comma now ends a line once the line has five
words, and a line that two pieces heard going on over their cut stays one. Against the written line breaks of the English
songs: F1 0.89, as Whisper's (Qwen3-ASR with its sentences: 0.70).

## Pieces, language, stem, speed

- **Piece length.** 30 s instead of 20 s: 10.7 against 11.2 % wrong words in English (better in 16 songs, worse in 7), the
  word starts the same.
- **Language.** Cohere finds the language itself but does not name it. Plenio reads it from the words heard
  (`plenio/core/heard_language.py`): right in 64 of 65 songs in a language Cohere knows - the other, written in Spanish,
  came out in Japanese, and no engine heard its lyrics in it. Hindi comes out as Japanese syllables; that is
  recognised, and the song goes on to Qwen3-ASR and Whisper.
- **Mix or vocal stem** (14 songs). The mix is heard a little better: 10.2 against 11.0 % (Qwen3: 16.8 against 17.6 %). The
  rule of Transcribe Lyrics - the stem only where it is heard more confidently by a margin - stays as it was.
- **Instrumentals.** In five of six Cohere heard nothing; in one, 35 words.
- **Speed and memory.** About 47 times real time once loaded (Whisper 30, Qwen3 19); at most 4.2 GB of graphics memory
  (Qwen3 5.9 GB). On the CPU one song of 4:08 took 42 s, loading included.

## The inference code

Cohere Transcribe 2 needs transformers 5.27; ComfyUI 0.41 to 0.48 ship an older 5.x, and Plenio installs no packages. The
model's code is vendored (`plenio/third_party/cohere_asr`, each change in its `NOTICE.md`) and runs on 5.5. Its alignment of
words to the audio is Plenio's own, instead of torchaudio's deprecated one: the same paths in about 300 random cases. It
was not compared with transformers 5.27 itself, which is not installed here.
