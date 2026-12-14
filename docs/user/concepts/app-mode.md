# App mode

ComfyUI's **App mode** hides the node graph and shows a form: the chosen controls on the right, the results below, and a *Run* button. Every Plenio template comes with an app configuration.

Switch with **Graph / App** at the top left of the canvas (ComfyUI shows a short tour the first time). Switching back to the graph keeps everything you set.

| Template | The app shows | Results |
|---|---|---|
| 0 · System Check | detail | the System Check report |
| 1 · YuE2 · Song | **mode**, template, **HQ mastering**, **writer model**, **ABC composer**, **ABC loop (ACE)**, **YuE2 steps**, description, genre, mood, tempo, key, meter, length, vocals, language, voice, theme, **lyrics** (idea or your own) with its text, **arrangement**, **genre closeness**, **creativity**, **lyrics fidelity**, take seed, draft seed, **arrangement seed** (each with its 🎲/🔒 switch), the buttons **Song Sheet · Text** and **Song Sheet · Score** | the mastered song (preview) and the export summary |
| 2 · YuE2 · Cover | the source file, **HQ mastering**, **writer model**, **mode**, template, description, genre, mood, vocals, language, voice, harmony, **arrangement**, **song flow closeness**, **lyrics closeness**, **creativity**, **lyrics fidelity**, **original notes**, **YuE2 steps**, take seed, draft seed, **arrangement seed** (each with its 🎲/🔒 switch), the buttons **Song Sheet · Score** and **Song Sheet · Text** | all takes, the mastered song and the export summary |
| 3 · MiniMax · Song | as 1 · YuE2 · Song without the arrangement seed (MiniMax has no planned score), with one button **Song Sheet** | the same |
| 4 · Enhance & Master | the audio file, **HQ mastering**, the presets of **HQ 1** and **HQ 2** ([Audio HQ](audio-hq.md)), EQ, loudness target, compression | the mastered song and the export summary |
| 5 · YuE2 · DAW | as 1 · YuE2 · Song without the ABC composer, the ABC loop and the arrangement seed (the score is yours), with the buttons **Song Sheet · Text** and **Song Sheet · DAW** | the mastered song (preview) and the export summary |
| 6 · ACE Flash · Song | as 1 · YuE2 · Song without the ABC composer, the ABC loop, the YuE2 steps and the arrangement seed ([ACE Flash](../paths/ace-flash.md)) | the mastered song (preview) and the export summary |
| 7 · ACE Flash · Cover | as 2 · YuE2 · Cover without the YuE2 steps | all takes, the mastered song and the export summary |
| 8 · ACE Flash · DAW | as 6 · ACE Flash · Song, with the buttons **Song Sheet · Text** and **Song Sheet · DAW** | the mastered song (preview) and the export summary |

## The mode in the app

- **new song every run** / **new cover every run**: set **Number of runs** above the *Run* button and press it once - every run writes and renders a different song from the brief, without stops. Each song is exported under its own title.
- **one song, stop to review** / **one cover, stop to review**: the run stops at a Song Sheet - a message says where, the results stay empty, and the line under the sheet's button reads **⏸ waiting for your approval** in amber (before the run it reads *⏸ stops here for review*, after your approval *✓ approved*). Press the sheet's button - the same Song Sheet editor as in the graph opens - check or edit the documents, press **Approve**, and press *Run* again. YuE2 stops twice: first at the text, then at the score (the cover: first the score, then the text). Once approved, every further run is a new take of the same song.

## What to know

- The app runs the whole template, including the Song Sheets with their current settings. A sheet that stops - for review, with a conflict between your edit and a new draft, or with an invalid document - says so in the line under its button (⏸ amber, ✖ red) and in a message; open it from there.
- The app shows the options of the default *vocals* choice: a **sung** song in the song templates, **instrumental** in the cover template. The options of the other choices (for example melody and lead instrument of an instrumental song, or the language of new cover lyrics) are set in the graph view - ComfyUI's App mode does not show options of a choice that is not selected.
- The **DAW template**'s app is usable for a first run (brief, seeds, both sheets, results), but the score is drawn in the graph's sheet editor: open **App mode** only after the sheet's score exists, or switch back to the graph to compose.
- The **writer model** (one list for every writing step), in *1 · YuE2 · Song* the **ABC composer** next to it ([ABC composer](abc-composer.md)) and the **creative mode** with its sliders are in the app ([Creative modes](creative-modes.md)); the music model's files, mastering targets and export formats are set in the graph, and the app keeps them.
- The **arrangement seed** gives another arrangement of the same song - only the arrangement runs again.
- The draft seed is 🔒 *same seed* (the same text every run; 🎲 *new seed* writes a new draft every run - more variety in a series, but in *one song, stop to review* every run then needs a new approval).
- The take seed is 🎲 *new seed*, so every run is a new take; in the mode *one song, stop to review* the documents stay cached as long as the brief is unchanged. The number shown is the last run's: switch to 🔒 to keep a take ([Seeds](seeds.md)).

*Build an app* (top bar) lets you change which controls the app shows; ComfyUI saves your choice in the workflow.
