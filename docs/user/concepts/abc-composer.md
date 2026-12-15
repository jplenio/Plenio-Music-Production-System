# ABC composer

**Let ACE write the score. Let YuE2 perform it.**

A YuE2 song is made in two steps: a *score* (the notes and chords, in ABC) and the *render* (YuE2 sings and plays that score). Since 2.5 the first step has a choice, the **ABC composer**:

| ABC composer | Who writes the score | Who renders the audio | What is loaded for the score |
|---|---|---|---|
| **ACE Music v1 Flash** (the default) | ACE Music v1 Flash, from the song's style and lyrics | YuE2 | only ACE's text encoder, released before YuE2 renders |
| **YuE2** | YuE2's own planner | YuE2 | YuE2, as before 2.5 |

*Choose who writes the notes. YuE2 always renders the audio.* Nothing else changes: the lyrics, the Song Sheet, the score editor, the takes, the mastering and the release are the same for both.

## The three paths

| Path | Score | Audio | Where |
|---|---|---|---|
| Hybrid (the default) | ACE Music v1 Flash | YuE2 | *1 · YuE2 · Song* and the recipes, with the ABC composer on **ACE Music v1 Flash** |
| YuE2 | YuE2 | YuE2 | the same with the ABC composer on **YuE2**, and wherever ACE Music is not set up |
| ACE | ACE Music v1 Flash | ACE Music v1 Flash | *6 · ACE Flash · Song*, *7 · Cover*, *8 · DAW* |

## Walkthrough

1. Open **1 · YuE2 · Song**. The **ABC composer** stands in group *1 · SONG*, under the writer model and the Performance Preset (and in App mode next to the writer model). It is on **ACE Music v1 Flash**.
2. Write your brief as usual. The composer's line says *Score by ACE Music v1 Flash · Audio by YuE2* - or, in yellow, that ACE is not set up here and YuE2 writes the score until then (Plenio Setup downloads the checkpoint; ACE Music needs a ComfyUI newer than 0.48.2). The brief's **ABC loop (ACE)** (3 by default) is how long ACE thinks over every note: 1 is fastest, 4 the *Ultra* preset's. The brief's **creativity** sets how freely ACE picks notes, chords and rhythms: 50 is ACE's own sampling, 100 (the default) clearly freer, lower steadier ([Creativity](creativity.md)).
3. Run. The writer writes the lyrics and style; ACE writes the score from the same style (as its caption) and the unchanged lyrics, planned for the brief's length and with the song's plan seed. YuE2's planner does not run.
4. With *one song, stop to review* the score stops in the Song Sheet like any score: change notes and chords, then approve.
5. YuE2 renders the approved score. ACE's text encoder has left the graphics card by then; its diffusion model and VAE are never loaded on this path.

If the score does not match the song form, *Match Song Form* asks for a second plan with the next seed - from the **same** composer.

The release record says who wrote the score (`song_form.composer`: the composer, its seed, the ABC loop, its sampling, the planned length, ACE's plan and checkpoint - or, when YuE2 stood in, why) and carries ACE Music's licence next to YuE2's.

## When the composer does not run

- **An approved or edited score** is your score: neither composer runs again for it. The Song Sheet says *Using your existing score. Change the composer for the next new score.*
- **A new take** of a song keeps its score.
- **Planning off** (a score you wrote yourself, or a loaded one): neither composer runs and nothing of ACE is loaded.

## When ACE cannot write the score

**Where ACE Music is not set up, YuE2 writes the score** - the song is made as before 2.5, the composer's line is yellow and the record names the reason:

| Reason | What to do for ACE's score |
|---|---|
| No ACE checkpoint | Plenio Setup → download ACE Music v1 Flash (6.9 GB) |
| ComfyUI 0.48.2 or older | update ComfyUI |

Every other failure stops the run with the reason and what to do - Plenio does not switch composer then, so a song never quietly gets another score than you chose:

| Reason | What to do |
|---|---|
| Style and lyrics longer than ACE reads | shorten the named part, or set the ABC composer to YuE2 |
| Out of graphics memory | close other programs, or set the ABC composer to YuE2 (your Song Sheet edits are kept) |
| A score YuE2 cannot read | run again (another seed), or set the ABC composer to YuE2 |

## Why did my cover keep its original melody?

A cover does not compose: its score is **transcribed from the recording** (SheetSage), so the original melody, chords and form are what YuE2 sings. *2 · YuE2 · Cover* and *5 · YuE2 · DAW* have no ABC composer for that reason - their score comes from the recording or the DAW sheet. For a new melody, make a song from the cover's lyrics (*1 · YuE2 · Song*, *Lyrics from: my lyrics*) with the composer of your choice.

## In the Player, the plug-in and the API

- **Plenio Player:** the whole studio shows *ABC composer* next to the writer model for YuE2 songs, then *ABC loop (ACE)*, *YuE2 steps* and the lyrics fidelity - set at once by the *Performance presets* above the form; it is saved with the studio's other choices.
- **A song's details:** the Player's *Details* tab and the song's page say *Lyrics by* and *Score (ABC) by*, and show the composer's seed, the planned length, ACE's plan, its checkpoint, text encoder and tokenizers; *Models* lists every model file the song was made with.
- **Plenio VST3:** under *More → The studio*, where the server offers it.
- **Song API v2:** the fields `score.composer` (`"ACE Music v1 Flash"`, the default, or `"YuE2"`), `abc_loop` and `yue2_steps` of `yue2-song` (`yue2_steps` also of `yue2-cover` and `yue2-daw`), and `"preset"` with `draft`, `standard`, `high` or `ultra`. API v1 has none of these fields and makes every song with YuE2's score and 32 steps, as in 1.6.0.

## Memory

On the YuE2 path nothing of ACE is loaded. On the hybrid path only ACE's text side is loaded for the score (no diffusion model, no VAE), and it is released before YuE2 renders - also when the score fails or the run is cancelled. Measured on a 16 GB card: [the 2.5 test report](../../test-reports/2026-12-14-abc-composer.md).

**On a smaller card:** writing the score peaked at about 4.7-4.8 GB of graphics memory, whatever the ABC loop (1 to 4), and about 4.5 GB of RAM for the loaded checkpoint ([the presets' report](../../test-reports/2026-12-14-performance-presets.md)). It is released before YuE2 loads, so the two never share the card; in a whole song the highest use came from the writer and the cover art, not from the score. The ABC loop and the YuE2 steps cost time, not memory. Not measured on a card smaller than 16 GB: there ComfyUI moves what does not fit to RAM, which is slower; where ACE is not set up, YuE2 writes the score as before.
