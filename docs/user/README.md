# Plenio user guide

- [Getting started](getting-started.md) - install, first run, choosing a template, how templates are laid out, the two ways to work (a new song every run, or one song with review stops)
- [Models and downloads](models.md) - which files each template needs, where they go, alternatives for smaller GPUs
- [Configuration](configuration.md) - offline mode, downloads, worker limits, Local LLM folders and servers
- [Licensing](licensing.md) - what the model licences mean for your songs
- [Troubleshooting](troubleshooting.md) - common messages and what to do
- [From 1.x to 2.0](from-1x-to-2.md) - what changes with the update, who notices it and what to do
- [1 · YuE2 · Song](paths/yue2-song.md) - new songs with YuE2, the Song Sheet, takes, instrumentals
- [2 · YuE2 · Cover](paths/yue2-cover.md) - covers of a recording: original lyrics, new lyrics or instrumental
- [3 · MiniMax · Song](paths/minimax-song.md) - new songs with MiniMax Music 3: structured caption, exact 5 000-token budget
- [4 · Enhance & Master](paths/enhance-master.md) - EQ, loudness and dynamics, FLAC/MP3/WAV with tags and cover for any recording
- [5 · YuE2 · DAW](paths/yue2-daw.md) - compose the score yourself: two voices, chord symbols and the Guide track
- [6-8 · ACE Flash · Song, Cover, DAW](paths/ace-flash.md) - ACE Music v1 Flash as the music model: an editable score and plan, rendered exactly as approved

Concepts:

- [Song Sheet](concepts/song-sheet.md) - which text and score reach the model, edits, conflicts, review
- [Continue a song](concepts/continue-a-song.md) - open a song's release record again: its workflow, its documents kept, new takes or edits from there
- [Styles](concepts/brief-templates.md) - the choice that shapes a song: choose, hear, what a style fills, writing your own lyrics
- [Audio HQ](concepts/audio-hq.md) - stereo cleanup, regenerated highs and de-reverb before the EQ, in every template's Master block; presets that follow the genre
- [Refine (48 kHz)](concepts/refine.md) - the super-resolution node of the library: engines, settings, licence, limits
- [Stems](concepts/stems.md) - split a song into vocals, drums, bass, other; the residual rule, the mixer, the buses
- [ABC composer](concepts/abc-composer.md) - who writes a YuE2 song's score: ACE Music v1 Flash (the default) or YuE2; YuE2 always renders the audio; the performance presets (Draft, Standard, High Quality, Ultra)
- [Score editor](concepts/score-editor.md) - correcting a score note by note, sections, playback and A/B
- [Instrumental](concepts/instrumental.md) - what Plenio guarantees for instrumentals and what it checks
- [Mastering and audio formats](concepts/mastering.md) - metering, EQ, dynamics, resampling, export formats and their limits
- [App mode](concepts/app-mode.md) - the templates as simple forms, with the mode and the Song Sheet buttons
- [Local LLMs](concepts/local-llm.md) - GGUF files from models/LLM and the models of LM Studio, Ollama, llama.cpp ... as the song writer or anywhere else
- [Seeds](concepts/seeds.md) - one switch per seed: 🔒 keep a part (the draft, the take), 🎲 renew it every run
- [Tags, variables and lyrics subtitles](concepts/tags-and-subtitles.md) - tags filled from the brief (`{genre}`, `{mood}` ...), file names, the lyrics as SRT timed by listening
- [Plenio Player](player/README.md) - in seven pages: listening, visuals, party, making songs, people & access, sharing, videos - listen to your songs: one click from ComfyUI or a double click without it; search, a page per song, lyrics and sheet music following the music, playlists, Winamp-style visuals; settings kept; a song back into ComfyUI
- [The Song API](concepts/song-api.md) - make songs from other programs: one HTTP request with a template's fields, the job followed to its record; the fields follow the template
- [Plenio VST3](https://github.com/jplenio/Plenio-Music-Production-System/tree/main/vst3#readme) - optional, for people who work in a DAW: a VST3 instrument (with ARA 2) that puts a song's takes, stems, MIDI and tempo map on your tracks in REAPER, Cubase, Studio One, Ableton Live, FL Studio or Bitwig; it talks to the Song API, on this computer or over the network with a token. Its installer is among the files of a release
- [Lyrics fidelity](concepts/lyrics-fidelity.md) - one take, or the best of two or three: a further take only while the best so far sang less than 96 % of its lyrics as written (takes longer)
- [Creativity](concepts/creativity.md) - one slider from steady to adventurous (0-200; 50 as before the slider, 100 the default): the writer's rules and temperature, the sampling of YuE2 and of ACE Music v1 Flash
- [Creative modes](concepts/creative-modes.md) - no arrangement (*off*) or planned arrangements (standard, varied, fantasy, sterile, many instruments, dramatic), the closeness sliders, which writer model
- [LoRAs for YuE2](concepts/loras.md) - up to four LoRAs on YuE2's plan or sound, ComfyUI's and the original layout, what does not fit left out; where LoRAs come from, and training
