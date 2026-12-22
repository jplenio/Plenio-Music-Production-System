/** A player that kept running through an update: its new page says so. */
import { describe, expect, it } from 'vitest'

import { version } from '../package.json'
import { outdatedNote } from '../src/player/outdated'

describe('a player older than its page', () => {
  it('is named with both versions and what to do', () => {
    const note = outdatedNote('2.5.1', '2.5.2')
    expect(note).toContain('updated to 2.5.2')
    expect(note).toContain('still runs 2.5.1')
    expect(note).toContain('start it again')
  })
  it('compares numbers, not letters', () => {
    expect(outdatedNote('2.9.0', '2.10.0')).not.toBe('')
    expect(outdatedNote('2.10.0', '2.9.0')).toBe('')
    expect(outdatedNote('1.9.9', '2.0.0')).not.toBe('')
    expect(outdatedNote('3.0.0', '2.9.9')).toBe('')
  })
  it('says nothing for the same version, or when none is known', () => {
    expect(outdatedNote(version)).toBe('')
    expect(outdatedNote(undefined, '2.5.2')).toBe('')
    expect(outdatedNote('', '2.5.2')).toBe('')
  })
  it('measures with the version the page was built with', () => expect(outdatedNote('0.1.0')).toContain(`updated to ${version}`))
})
