import type { Show } from '../../contract/show.ts'
import { readFavorites, writeFavorites } from '../stores/favorites.ts'
import { readSession } from '../stores/sessions.ts'
import type { Outcome } from '../types/outcome.ts'

// Убрать шоу из избранного того, кто зовёт. Если шоу там нет, список просто не меняется.
export function removeFavorite(token: string | null, id: number): Outcome<Show[]> {
  const email = token && readSession(token)
  if (!email) return { status: 'error', error: 'unauthorized' }

  const shows = (readFavorites(email) ?? []).filter((show) => show.id !== id)
  writeFavorites(email, shows)
  return { status: 'success', data: shows }
}
