# ABC Composer

Who writes the score of a YuE2 song: **ACE Music v1 Flash** (the default) or **YuE2**. YuE2 always renders the audio.

Inside the *YuE2 Plan* block, after each YuE2 planner (the first plan and the second one *Match Song Form* may ask for). With YuE2 it asks for YuE2's plan and passes it on unchanged - nothing of ACE is loaded. With ACE Music v1 Flash, YuE2's planner never runs: ACE writes the score from the same style and lyrics, with the same seed, for the brief's target length; only its score goes on to the Song Sheet and to YuE2. ACE's plan is kept in the release record, with the seed, the ABC loop and the model.

- **abc_loop** - *ABC loop (ACE)*, from the Song Brief: how often ACE's language model runs its shared layers per token (1-6, 3 by default; ComfyUI's own node defaults to 2). More is slower; the graphics memory stays about the same. A workflow saved before 2.5 uses 3.
- **creativity** - the brief's, for the sampling of ACE's plan and score: 50 is ACE's own, lower is steadier, higher freer (the brief's default is 100). YuE2's planner has its own in the block (*Plan creativity*).

Only the checkpoint's text encoder is loaded, and it leaves the graphics card before YuE2 renders. An approved or edited score in the Song Sheet asks for no plan, so neither composer runs: change the composer for the next new score.

**Without ACE Music** (a ComfyUI of 0.48.2 or older, or no checkpoint) YuE2 writes the score: the node's line is yellow and names what is missing, and the record says *YuE2* with the reason. Every other failure of ACE - a style and lyrics longer than it reads, no graphics memory, a score YuE2 cannot read - stops the run with what to do; it does not switch composer then.
