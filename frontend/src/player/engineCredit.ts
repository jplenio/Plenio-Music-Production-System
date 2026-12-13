/** The attribution a music model's licence asks for, shown wherever its songs are made or played (2.5). */
export interface Credit {
  name: string
  url: string
}

const CREDITS: Record<string, Credit> = {
  'ACE Music v1 Flash': { name: 'ACE Music', url: 'https://acemusic.ai' },
}

/** The credit for a song's music model (its name as the library gives it), or null. */
export function engineCredit(model: string | null | undefined): Credit | null {
  return (model && CREDITS[model]) || null
}
