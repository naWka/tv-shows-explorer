import { favoritesStore } from '@stores/favoritesStore/favoritesStore'
import { userStore } from '@stores/userStore/userStore'
import { removeFromStorage } from '@libs/storage/core/storage'
import { SESSION_STORAGE_KEY } from './storageKey'

// Забыть вход: пользователя, его ключ и его избранное — в сторах и в хранилище. Поиск остаётся: он открыт и гостю.
export function forgetSession() {
  userStore.setEmail(null)
  userStore.setToken(null)
  favoritesStore.setShows([])
  removeFromStorage(SESSION_STORAGE_KEY)
}
