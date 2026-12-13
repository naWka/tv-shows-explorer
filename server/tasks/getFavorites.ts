import type { Show } from '../../contract/show.ts'
import { readFavorites } from '../stores/favorites.ts'
import { readSession } from '../stores/sessions.ts'
import type { Outcome } from '../types/outcome.ts'

export function getFavorites(token: string | null): Outcome<Show[]> {
  const email = token && readSession(token)
  if (!email) return { status: 'error', error: 'unauthorized' }

  return { status: 'success', data: readFavorites(email) ?? [] }
}
