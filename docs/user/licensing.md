# Licensing in plain words

*This is a summary, not legal advice. The licence texts linked on each model card are authoritative.*

## Plenio

Plenio's code is Apache-2.0. You may use, change and share it, also commercially, under that licence.

## Models

Plenio never ships model weights; the templates point to the official downloads. Each model has its own licence:

| Model | Licence | What it means |
|---|---|---|
| YuE2-3B, YuE2 VAE, SheetSage2 | CC BY-NC 4.0 | **non-commercial** use only, with attribution |
| YuE2 instrumental LoRA (community) | CC BY-NC 4.0 | non-commercial |
| MiniMax Music 3 | MiniMax-Music3 Community License | commercial use has conditions (see the licence) |
| ACE Music v1 Flash | ACE Music v1 Flash Community License | attribution to [ACE Music](https://acemusic.ai); conditions above an annual revenue threshold and for generating music for others (see below) |
| Gemma 4 (Comfy-Org repackaging; Unsloth's GGUFs of the default writer), Qwen 3.5 (Comfy-Org repackaging) | Apache-2.0 | permissive |
| Cohere Transcribe 2 (lyrics ASR: covers, subtitles, Best Take) | Apache-2.0 | permissive |
| Qwen3-ASR 1.7B, Qwen3-ForcedAligner 0.6B (the lyrics ASR's fallback) | Apache-2.0 | permissive |
| faster-whisper large-v3 (the lyrics ASR's last fallback) | MIT | permissive |
| FLUX.2 Klein 4B, its Qwen3 4B text encoder and the FLUX.2 VAE (optional Cover Art) | Apache-2.0 | permissive (check the model cards of other FLUX.2 variants before switching: their licences may differ) |

Songs made with a YuE2 path are therefore subject to the non-commercial terms of YuE2 (and SheetSage2 and the adapter in covers). Plenio writes the licence notices of the models used into each release record (`<song>.plenio.json`): the music model's licence, and SheetSage2 and the instrumental adapter when the workflow loads them.

A cover image made with the optional Cover Art block (FLUX.2 Klein 4B) is under the permissive Apache-2.0 terms of that model; the song itself keeps the terms of its music model.

## ACE Music v1 Flash

Songs made with the ACE templates, and YuE2 songs whose score ACE wrote ([ABC composer](concepts/abc-composer.md)), carry the attribution to [ACE Music](https://acemusic.ai) in their release record, and Plenio shows it with a link where they are made and played. Read the licence on the model's page before you publish: it sets conditions above an annual revenue threshold (USD 500,000 in the text Plenio was built against) and separately for offering music generation to others, whatever the revenue. For that reason Plenio Player makes songs **with ACE Music v1 Flash as the music model** only for the host - you at the player's computer, and your own devices by *My devices*; co-hosts, makers, listeners and the guests of a party make their songs with YuE2. ACE's **ABC composer** writes the score of a YuE2 song for everybody (YuE2 performs it), and the player credits [ACE Music](https://acemusic.ai) under the form that makes a song, where a song with an ACE score plays, and in *Settings*. A cover made with ACE also carries the terms of SheetSage2 (CC BY-NC 4.0), which transcribes its score, and the rights of the original recording.

## Optional Python packages

Plenio installs no Python packages. Cover art is embedded into FLAC and MP3 by Plenio's own code (since 0.2.2; earlier versions used the optional GPL package mutagen, which is no longer used). The optional **faster-whisper** (MIT) is only needed for the lyrics ASR's last fallback (languages neither Cohere Transcribe 2 nor Qwen3's aligner times). The inference code of Cohere Transcribe 2 and Qwen3-ASR (Apache-2.0) is part of Plenio (`plenio/third_party/cohere_asr`, from transformers 5.27.1, and `plenio/third_party/qwen3_asr`, from 5.17) and runs on ComfyUI's own transformers.

## Covers

A cover uses somebody else's composition - its melody and, with *original lyrics*, its words. The model licences above do not cover those rights: publishing a cover generally needs the permission of the rights holders (for example a mechanical licence), even when the recording itself was made legally. Only transcribe and cover recordings you are allowed to use.
