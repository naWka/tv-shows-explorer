import type { CacheEntry } from '../types/cache.ts'

// Ответы TVmaze по ключу запроса. Только хранит: свежая ли запись, решает таска readFreshCache.
const cache: Record<string, CacheEntry> = {}

export function readCache(key: string): CacheEntry | undefined {
  return cache[key]
}

export function writeCache(key: string, entry: CacheEntry) {
  cache[key] = entry
}
