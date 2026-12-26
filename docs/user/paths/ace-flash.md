# 6-8 · ACE Flash · Song, Cover, DAW

<!--videos:learn-engines-->▶ **Video:** [Which model is singing?](https://jplenio.github.io/Plenio-Music-Production-System/go/learn-engines/) (1:56)<!--/videos-->

Three templates in which **ACE Music v1 Flash** is the music model: it plans a song - a **score** (melody and chords, the same two voices as YuE2's) and a short **plan** (tempo, metre, key, caption, duration) - and renders exactly that score and plan. Plenio stops at the score, so you can read and change it before anything is sung.

Most songs are better made in [1 · YuE2 · Song](yue2-song.md), where ACE writes the score and YuE2 sings and plays it (the [ABC composer](../concepts/abc-composer.md), its default): in listening, ACE's own audio carries a noticeable AI hiss, and YuE2 remains the reference for a sung song. These templates are for hearing ACE perform, and for comparing.

```text
6 · Song:  Song Brief -> Write Song -> Song Sheet · Text -> ACE Flash Plan -> Song Sheet · Score -> ACE Flash Render -> Master -> Export Release
7 · Cover: Source -> Transcribe Score -> Arrange -> Song Sheet · Score -> lyrics -> Song Sheet · Text -> ACE Score -> ACE Flash Render -> Master -> Export Release
8 · DAW:   Song Brief -> Write Song -> Song Sheet · Text -> Score Tools -> ACE Score -> Song Sheet · DAW -> ACE Flash Render -> Master -> Export Release
```

## Before you start

- ACE Music v1 Flash needs a **ComfyUI newer than 0.48.2**; the [System Check](../troubleshooting.md) says whether this one has it and tells a missing checkpoint apart from a ComfyUI too old for it.
- **Plenio Setup** downloads the checkpoint (about 6.9 GB). Without it, or on an older ComfyUI, these three templates cannot run - every other template works as before.

## 6 · ACE Flash · Song

1. Describe the song in the **Song Brief** and choose the mode (*new song every run*, or *one song, stop to review*).
2. Press **Run**. The writer model drafts title, caption, lyrics and an artwork prompt; ACE plans score and plan.
3. **Inspect and edit:** *Song Sheet · Text* holds caption and lyrics; *Song Sheet · Score* holds the score and, in its *plan* field, the plan. ACE plays the score as approved and reads tempo, metre and key **from the plan**: when you change them in the score, switch on *plan follows score* in the render block (the sheet notes where plan and score differ).

The take lasts at most the plan's **duration** (ACE can end earlier) - raise it when you lengthen the score. Caption and lyrics must fit ACE's limits (4 096 characters for the planner, 2 048 tokens of lyrics); the sheets count them and stop before the render instead of letting the end be dropped. **Creativity** shapes the writer and how freely ACE samples the score, its plan and the take: 50 is ACE's own sampling, 100 (the default) clearly freer, lower steadier ([Creativity](../concepts/creativity.md)).

## 7 · ACE Flash · Cover

1. Load the **source** recording (up to 5:00 - trim a longer song with the optional *Excerpt* node).
2. In the **Cover Brief** choose the mode, the target style and what happens to the vocals (*original lyrics*, *instrumental* or *new lyrics*); *harmony* keeps or replaces the original chords.
3. Press **Run**: SheetSage2 transcribes the source (once; later runs reuse it). With *one cover, stop to review* the run stops at **Song Sheet · Score**, then at **Song Sheet · Text**.
4. Run again to render: ACE performs the approved score. Its plan is written from the approved score's header, the approved caption and the score's length - nothing ACE reads is planned anew.

Original lyrics are what *Transcribe Lyrics* hears in the source, placed into the score's sections and checked by **Fix Misheard Words**; your text always wins. The rest works as in [2 · YuE2 · Cover](yue2-cover.md).

## 8 · ACE Flash · DAW

Write the song yourself and let ACE perform it: the lyrics come from the writer (or from you), the **score** is yours - *Vocal* (`V: Vocal`), *Instrument* (`V: Ins`) and the chord symbols, as in [5 · YuE2 · DAW](yue2-daw.md); the *Guide* track is never sent to ACE.

1. Describe the song in the **Song Brief**; *one song, stop to review* is the default.
2. Press **Run**. The writer drafts title, caption and lyrics; *Score Tools* builds an empty score from the brief, and *ACE Score* writes the plan from it.
3. The run stops at **Song Sheet · DAW**: compose in the piano roll (or import a MIDI file), set chords, name the sections, correct the lyrics in *Song Sheet · Text*, and approve both sheets.
4. Run again: ACE renders exactly the score you approved. *plan follows score* is on here, so a tempo, metre or key you changed reaches the plan; raise the plan's duration when your score grows longer (the sheet warns).

## Finishing and App mode

Master, cover art, files and the release record work as in the YuE2 templates ([Finishing](yue2-song.md#finishing-master-cover-art-files)). *HQ 2 · Regenerate Highs* (the **HQ Mastering** switch) is made for AI shimmer; whether it removes ACE's hiss has not been measured. In **App mode** the three templates show the mode, HQ mastering, the writer model, the brief (the cover: the source and the Cover Brief), the lyrics fidelity, the seeds and the Song Sheet buttons - see [App mode](../concepts/app-mode.md).

## In the Player, the plug-in and the API

- **Plenio Player:** ACE Music v1 Flash as the music model is the host's only - at the player's computer and on their own devices by *My devices*. Co-hosts, makers, listeners and party guests make YuE2 songs, whose score ACE writes ([why](../licensing.md)).
- **Plenio VST3** offers it in *New song* where ComfyUI serves the templates; **Song API v2** as `ace-flash-song`, `ace-flash-cover` and `ace-flash-daw` (not in API v1).

## Licence

ACE Music v1 Flash: **ACE Music v1 Flash Community License** - music generation powered by [ACE Music](https://acemusic.ai). A cover also carries the terms of SheetSage2 (CC BY-NC 4.0), which transcribes its score, and the rights of the original recording. See [Licensing](../licensing.md).
