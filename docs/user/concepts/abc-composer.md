# ABC composer

**Let ACE write the score. Let YuE2 perform it.**

A YuE2 song is made in two steps: a *score* (the notes and chords, in ABC) and the *render* (YuE2 sings and plays that score). Since 2.5 the first step has a choice, the **ABC composer**:

| ABC composer | Who writes the score | Who renders the audio | What is loaded for the score |
|---|---|---|---|
| **YuE2** (the default) | YuE2's own planner | YuE2 | YuE2, as before 2.5 |
| **ACE Music v1 Flash** | ACE Music v1 Flash, from the song's style and lyrics | YuE2 | only ACE's text encoder, released before YuE2 renders |

*Choose who writes the notes. YuE2 always renders the audio.* Nothing else changes: the lyrics, the Song Sheet, the score editor, the takes, the mastering and the release are the same for both.

## The three paths

| Path | Score | Audio | Where |
|---|---|---|---|
| YuE2 | YuE2 | YuE2 | *1 · YuE2 · Song* with the ABC composer on **YuE2**, the recipes |
| Hybrid | ACE Music v1 Flash | YuE2 | *1 · YuE2 · Song* with the ABC composer on **ACE Music v1 Flash** |
| ACE | ACE Music v1 Flash | ACE Music v1 Flash | *6 · ACE Flash · Song*, *7 · Cover*, *8 · DAW* |

## Walkthrough

1. Open **1 · YuE2 · Song**. The **ABC composer** stands in group *1 · SONG*, under the writer model and the preset (and in App mode next to the writer model).
2. Set it to **ACE Music v1 Flash** and write your brief as usual. Its line says *Score by ACE Music v1 Flash · Audio by YuE2* - or, if ACE is not set up here, what is missing (Plenio Setup downloads the checkpoint; ACE Music needs a ComfyUI newer than 0.48.2).
3. Run. The writer writes the lyrics and style; ACE writes the score from the same style (as its caption) and the unchanged lyrics, planned for the brief's length and with the song's plan seed. YuE2's planner does not run.
4. With *one song, stop to review* the score stops in the Song Sheet like any score: change notes and chords, then approve.
5. YuE2 renders the approved score. ACE's text encoder has left the graphics card by then; its diffusion model and VAE are never loaded on this path.

If the score does not match the song form, *Match Song Form* asks for a second plan with the next seed - from the **same** composer.

The release record says who wrote the score (`song_form.composer`: the composer, its seed, the planned length, ACE's plan and checkpoint) and carries ACE Music's licence next to YuE2's.

## When the composer does not run

- **An approved or edited score** is your score: neither composer runs again for it. The Song Sheet says *Using your existing score. Change the composer for the next new score.*
- **A new take** of a song keeps its score.
- **Planning off** (a score you wrote yourself, or a loaded one): neither composer runs and nothing of ACE is loaded.

## When ACE cannot write the score

Plenio never switches to YuE2 by itself. The run stops with the reason and what to do:

| Reason | What to do |
|---|---|
| No ACE checkpoint | Plenio Setup → download ACE Music v1 Flash, or set the ABC composer to YuE2 |
| ComfyUI 0.48.2 or older | update ComfyUI, or set the ABC composer to YuE2 |
| Style and lyrics longer than ACE reads | shorten the named part, or set the ABC composer to YuE2 |
| Out of graphics memory | close other programs, or set the ABC composer to YuE2 (your Song Sheet edits are kept) |
| A score YuE2 cannot read | run again (another seed), or set the ABC composer to YuE2 |

## Why did my cover keep its original melody?

A cover does not compose: its score is **transcribed from the recording** (SheetSage), so the original melody, chords and form are what YuE2 sings. *2 · YuE2 · Cover* and *5 · YuE2 · DAW* have no ABC composer for that reason - their score comes from the recording or the DAW sheet. For a new melody, make a song from the cover's lyrics (*1 · YuE2 · Song*, *Lyrics from: my lyrics*) with the composer of your choice.

## In the Player, the plug-in and the API

- **Plenio Player:** the whole studio shows *ABC composer* next to the writer model for YuE2 songs; it is saved with the studio's other choices.
- **A song's details:** the Player's *Details* tab and the song's page say *Lyrics by* and *Score (ABC) by*, and show the composer's seed, the planned length, ACE's plan, its checkpoint, text encoder and tokenizers; *Models* lists every model file the song was made with.
- **Plenio VST3:** under *More → The studio*, where the server offers it.
- **Song API v2:** the field `score.composer` of `yue2-song` (`"YuE2"` or `"ACE Music v1 Flash"`). Left out, a song is made as before. API v1 has no such field and makes every song with YuE2's score, as in 1.6.0.

## Memory

On the YuE2 path nothing of ACE is loaded. On the hybrid path only ACE's text side is loaded for the score (no diffusion model, no VAE), and it is released before YuE2 renders - also when the score fails or the run is cancelled. Measured on a 16 GB card: [the 2.5 test report](../../test-reports/2026-12-14-abc-composer.md).
