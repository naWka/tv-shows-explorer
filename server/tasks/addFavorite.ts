import type { Show } from '../../contract/show.ts'
import { ApiError } from '../libs/tvmaze/core/apiError.ts'
import { getShow } from '../libs/tvmaze/adapters/getShow.ts'
import { writeCache } from '../stores/cache.ts'
import { readFavorites, writeFavorites } from '../stores/favorites.ts'
import { readSession } from '../stores/sessions.ts'
import type { Outcome } from '../types/outcome.ts'
import { readFreshCache } from './readFreshCache.ts'

// Добавить шоу в избранное того, кто зовёт. Само шоу берём из кеша или из TVmaze, а не от сайта:
// в избранном только настоящие данные. Сессию проверяем до TVmaze: гостю незачем ждать его ответа.
export async function addFavorite(token: string | null, id: number): Promise<Outcome<Show[]>> {
  const email = token && readSession(token)
  if (!email) return { status: 'error', error: 'unauthorized' }

  const key = `show:${id}`
  let show = readFreshCache<Show>(key)

  if (!show) {
    try {
      show = await getShow(id)
    } catch (error) {
      if (error instanceof ApiError) return { status: 'error', error: error.kind }
      throw error
    }
    writeCache(key, { savedAt: Date.now(), value: show })
  }

  // Список читаем после ответа TVmaze: пока его ждали, другой запрос мог список поменять.
  // Новое — в начало; шоу уже в избранном — список не меняется.
  const shows = readFavorites(email) ?? []
  if (shows.some((favorite) => favorite.id === id)) return { status: 'success', data: shows }

  const updated = [show, ...shows]
  writeFavorites(email, updated)
  return { status: 'success', data: updated }
}
