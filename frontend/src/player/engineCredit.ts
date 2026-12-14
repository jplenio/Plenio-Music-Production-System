/**
 * The attribution ACE Music v1 Flash's licence asks for (2.5): a visible link with the text *ACE Music*, wherever a
 * song is made with it or its score, and wherever such a song plays - discreet, in the secondary text, never only in
 * a tooltip.
 */
export interface Credit {
  name: string
  url: string
}

/** ACE Music's credit. */
export const ACE_MUSIC: Credit = { name: 'ACE Music', url: 'https://acemusic.ai' }

const CREDITS: Record<string, Credit> = {
  'ACE Music v1 Flash': ACE_MUSIC,
}

/** The credit for a song's music model (its name as the library gives it), or null. */
export function engineCredit(model: string | null | undefined): Credit | null {
  return (model && CREDITS[model]) || null
}

/** A credit line: the text before the link, the link, the text after it. */
export interface CreditLine {
  lead: string
  credit: Credit
  tail: string
}

/** What a song of the library credits: its music model (``Music generation powered by``) or the composer of its
 * score (``Composition by``) - null for a song with neither. */
export function songCredit(song: { model?: string | null; score_by?: string | null } | null | undefined): CreditLine | null {
  if (!song) return null
  const model = engineCredit(song.model)
  if (model) return { lead: 'Music generation powered by ', credit: model, tail: '' }
  const score = engineCredit(song.score_by)
  return score ? { lead: 'Composition by ', credit: score, tail: ` · Audio generation by ${song.model || 'YuE2'}` } : null
}

/** The line under the form that makes a song (shown to everybody who makes one): the music model chosen, and for a
 * YuE2 song who writes its score - ACE Music where this ComfyUI has it (``ace``), unless the studio chose YuE2. */
export function makeCredit(engine: string, kind: 'song' | 'cover', composer: unknown, ace: boolean): CreditLine {
  if (engine === 'ace_music_flash') return { lead: 'Music generation powered by ', credit: ACE_MUSIC, tail: '' }
  if (kind === 'song' && ace && composer !== 'YuE2') return { lead: 'Composition by ', credit: ACE_MUSIC, tail: ' · Audio generation by YuE2' }
  return { lead: 'Audio generation by YuE2 · music generation in Plenio powered by ', credit: ACE_MUSIC, tail: '' }
}
