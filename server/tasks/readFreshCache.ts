import { readCache } from '../stores/cache.ts'

// Столько живёт ответ TVmaze: такой же запрос за это время в TVmaze не уходит.
const LIFETIME_MS = 5 * 60 * 1000

/** Ответ из кеша, если он свежий. Устаревший как будто не сохраняли: его перезапишет новый ответ TVmaze. */
export function readFreshCache<Value>(key: string): Value | undefined {
  const entry = readCache(key)
  if (!entry || Date.now() - entry.savedAt > LIFETIME_MS) return undefined

  return entry.value as Value
}
