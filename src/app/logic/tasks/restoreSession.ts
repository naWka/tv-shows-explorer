import { userStore } from '@stores/userStore/userStore'
import { readFromStorage } from '@libs/storage/core/storage'
import type { Session } from '@contract/session'
import { SESSION_STORAGE_KEY } from '@tasks/session/storageKey'

// Вернуть вход после перезагрузки: email и ключ лежат в хранилище с последнего входа.
export function restoreSession() {
  const session = readFromStorage(SESSION_STORAGE_KEY) as Session | null
  if (session === null) return

  userStore.setEmail(session.email)
  userStore.setToken(session.token)
}
