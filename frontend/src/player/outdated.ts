/**
 * An update writes this page anew at once, but a player that runs keeps the program it started with: the new page
 * then asks for things the old player does not have (the style covers stayed empty), and nothing said why. The page
 * knows the version it was built with, the player says its own, and the difference becomes a sentence.
 */
import { version as built } from '../../package.json'

/** ``2.10.1`` -> ``[2, 10, 1]``; ``null`` when it is no version. */
function parts(version: string): number[] | null {
  const found = /^(\d+)\.(\d+)\.(\d+)/.exec(version)
  return found ? found.slice(1).map(Number) : null
}

/** The sentence for a player older than its page, or ``''`` (the same version, a newer player, none known). */
export function outdatedNote(running: string | undefined, page: string = built): string {
  const [is, wanted] = [parts(running ?? ''), parts(page)]
  if (!is || !wanted) return ''
  const at = wanted.findIndex((n, i) => n !== is[i])
  if (at < 0 || is[at]! > wanted[at]!) return ''
  return `Plenio was updated to ${page}, but this player still runs ${running}. Some pictures and functions are missing until you stop it and start it again.`
}
