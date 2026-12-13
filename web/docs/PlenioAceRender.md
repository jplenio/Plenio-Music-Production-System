# ACE Render Input

The last check before **ACE Music v1 Flash** renders: the approved score, plan, caption and lyrics from the Song Sheets, prepared exactly as the music model reads them. Sits inside the *ACE Flash Render* block.

- **Score**: given with ACE's native ending. An empty score stops the run - ACE would otherwise write a score of its own.
- **Plan**: an empty or broken plan stops the run - ACE would otherwise plan again. *plan follows score* on: tempo, metre and key are taken from the score (after you changed them there); off (default): the plan as approved.
- **Caption**: *the plan's caption* (default, as ACE does it natively) or *the sheet's caption* (after you changed the caption).
- **Budget**: caption and lyrics must fit ACE's limits (4 096 characters for the planner, 2 048 tokens of lyrics for the music model); Plenio stops instead of letting the end of the lyrics be dropped.
- **Duration**: the plan's `duration` (what the score was planned for; edit it in Song Sheet · Score), else the brief's length. The take lasts at most this long; ACE can end earlier.

[ACE Music](https://acemusic.ai)
