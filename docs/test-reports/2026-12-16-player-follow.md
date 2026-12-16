# How exactly the player follows a song (2026-12-16, 2.5.1)

The Plenio Player's notation and lyrics against the music, before and after 2.5.1, and how fast a song starts. Read-only
study of one library of YuE2 songs; only aggregates are kept, and the songs are not named.
Computed on the processor; no song was rendered for it.

## The notation

Judged by the recording alone: in every stretch of the score (6 s, every 2 s) the notes' own onsets, pitch class by
pitch class, name the shift at which the score would fit best. Only stretches where one shift stands out count. 143
songs; *within 0.05 s* is the share of those stretches where the player's place is that near to the best one.

| | within 0.05 s, sung songs | within 0.05 s, instrumentals | songs followed |
|---|---|---|---|
| 2.5.0: the path through the pitch classes | 38 % | 41 % | 111 of 143 |
| the measured syllables | 38 % | - | - |
| **2.5.1: pulse or path, the notes decide** | **82 %** | **89 %** | **134 of 143** |

The map uses the same kind of evidence as the judge, so the numbers say how well the two ways are chosen between and
not how a listener sees it. Followed by ear and eye afterwards, on songs of the same library, the notes kept to the
music much better than before. The work takes about a second of one processor core per song, once.

**6/8:** the library that draws the notes counts beats of the metre and cuts their number to a whole one. Two of the
143 scores were in 6/8; their cursor ran 1.5 times too fast, 42 s off at the end of one. Now the drawn times of all 143
are the score's.

## The lyrics

Judged by the voice alone: the vocal stems of 25 songs, separated for this study; an onset is a rise of the stem's
spectrum while somebody sings. *Moved by chance* is the same lyrics shifted by a random time.

| | syllables within 0.05 s of an onset | within 0.1 s | lines within 0.1 s | in one step with the syllable before (< 0.05 s) |
|---|---|---|---|---|
| moved by chance | 33 % | 54 % | 47 % | - |
| as the record has them (2.5.0) | 52 % | 73 % | 78 % | 7 % |
| the words as heard, before any score | 61 % | 80 % | 87 % | 9 % |
| 2.5.1 at the export (no map of the bars) | 55 % | 75 % | 85 % | 3 % |
| **2.5.1 in the player** | **59 %** | **76 %** | **85 %** | **3 %** |

The words as heard are fewer: they leave out what was not heard, and the syllables inside a word, which are the hard
ones. The lyrics of all 798 songs whose records keep the heard words were timed again without an error: 20,937 lines
before, 21,009 after - 136 more, and 64 fewer where nothing was heard and no time is left between the lines around.
It takes about 0.1 s a song. In listening, the lines came up much closer to the point where they are sung. How well the words are *heard* is measured in [the lyrics ASR's report](2026-12-16-lyrics-asr.md).

## How fast a song starts

From the click to the first sound, in Chromium, with the player's page open in several tabs:

| Tabs open | 2.5.0 | 2.5.1 |
|---|---|---|
| 1 | - | 0.10 s |
| 5 | 3.5 s, or no start | - |
| 6 | no start | 0.21 s |
| 10 | - | 0.18 s |

Following songs start 0.03 to 0.07 s after the one before. Not measured: other browsers, and a hard disk that has to
spin up before the first song.
