# Performance Preset

Sets the template's **quality** in one choice - never what the song is (its length, vocals, style and lyrics stay as you set them). The same presets as the Plenio Player's *Make a song* and the Song API's `"preset"`:

| Preset | ABC loop (ACE) | YuE2 steps | Lyrics fidelity | HQ mastering |
|---|---|---|---|---|
| `draft` - Draft | 1 | 16 | standard | off |
| `standard` - Standard (the templates as shipped) | 3 | 32 | standard | off |
| `high` - High Quality | 3 | 48 | high - best of 2 takes | off |
| `ultra` - Ultra (experimental) | 4 | 64 | highest - best of 3 takes | on |

Choosing one changes the fields where you see them - the Song Brief's *ABC loop (ACE)*, *YuE2 steps* and *lyrics fidelity*, the *HQ Mastering* card; **Ctrl+Z** takes the change back. A field the template does not have is left alone: a MiniMax or ACE Flash template has no YuE2 steps or ABC loop, a cover no ABC loop. `none` sets nothing.

The node's title names the preset, and says **(modified)** once one of its settings differs in the workflow - *Performance Preset · Standard (modified)*. Only the title shown changes: the node's own title is saved as it is.

**What they cost.** The ABC loop is how often ACE's language model runs its shared layers per token while it writes the score: more is slower; its graphics memory stays about the same (measured: [the report](../../docs/test-reports/2026-12-14-performance-presets.md)). YuE2 steps are the sampling steps of every take: the render's time grows with them, its memory does not. *best of 2/3 takes* renders up to two or three times. *Ultra* is experimental: more steps and loops were not heard to be better yet.

The node does nothing when the workflow runs: it has no outputs. The presets live in one file, `resources/presets/make.json`; a workflow saved with one of 2.0's six presets (*best*, *party*, *sketch*, *full*, *takes*, *instrumental*) still opens and runs, and the Song API still accepts them.
