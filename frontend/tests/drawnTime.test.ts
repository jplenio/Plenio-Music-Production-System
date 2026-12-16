/** The notation's own clock (abcjs) counts in beats of the metre; the score's tempo is in quarter notes. In 6/8, where
 * a beat is three eighths, the cursor ran half as fast again as the music: 42 s ahead at the end of one song. */
import abcjs from 'abcjs'
import { describe, expect, it } from 'vitest'

import { DRAWN_AT, drawnScale } from '../src/player/timing'

type Tune = { getBeatLength(): number; millisecondsPerMeasure(beatsAMinute: number): number }
const tune = (metre: string) => abcjs.renderAbc('*', `X:1\nM:${metre}\nL:1/8\nQ:1/4=80\nK:C\nc2|\n`)[0] as unknown as Tune

describe('the time of the drawn notes', () => {
  it.each([
    ['4/4', 80, 4],
    ['3/4', 92.5, 3],
    ['6/8', 79, 3], // 52.67 beats a minute: abcjs alone would count 52
    ['12/8', 80, 6],
    ['2/2', 80, 4],
  ])('a bar of %s at %d takes its %d quarter notes', (metre, tempo, quarters) => {
    const drawn = tune(metre)
    expect(drawn.millisecondsPerMeasure(DRAWN_AT) * drawnScale(tempo, drawn.getBeatLength())).toBeCloseTo((quarters * 60_000) / tempo)
  })
})
