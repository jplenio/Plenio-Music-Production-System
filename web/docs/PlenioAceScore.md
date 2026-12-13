# ACE Score

Takes the score and the plan that **ACE Music v1 Flash** wrote (*ACE Music Flash Generate ABC*) into the form Plenio's Song Sheet and score editor read. Sits inside the *ACE Flash Plan* block.

ACE Music writes the same two-voice ABC as YuE2, with one difference: a blank line after the last bar. This node keeps the score with a single final line break; *ACE Render Input* gives the blank line back, so an untouched score reaches the music model byte for byte as ACE wrote it. Nothing else is changed.

The summary says where the plan's tempo, metre or key differs from the score's - the music model reads them from the plan.

[ACE Music](https://acemusic.ai)
