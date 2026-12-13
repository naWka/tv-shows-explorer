import type { Show } from '../../contract/show.ts'

// Избранное по email, сначала то, что добавили последним. Лежит по email, а не по сессии: вышел и вошёл
// под тем же email — список на месте. Только хранит: что добавить и что убрать, решают таски.
const favorites: Record<string, Show[]> = {}

/** undefined — этот email ещё ничего не добавлял. */
export function readFavorites(email: string): Show[] | undefined {
  return favorites[email]
}

export function writeFavorites(email: string, shows: Show[]) {
  favorites[email] = shows
}
