/** Запись кеша: ответ TVmaze и когда его сохранили. Свежая ли она, решает таска. */
export type CacheEntry = { savedAt: number; value: unknown }
