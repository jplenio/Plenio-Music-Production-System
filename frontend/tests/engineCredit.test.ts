import { describe, expect, it } from 'vitest'
import { engineCredit } from '../src/player/engineCredit'

describe('engineCredit', () => {
  it('credits ACE Music for its songs and nobody else', () => {
    expect(engineCredit('ACE Music v1 Flash')).toEqual({ name: 'ACE Music', url: 'https://acemusic.ai' })
    expect(engineCredit('YuE2')).toBeNull()
    expect(engineCredit('')).toBeNull()
  })
})
