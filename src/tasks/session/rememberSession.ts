import { userStore } from '@stores/userStore/userStore'
import { writeToStorage } from '@libs/storage/core/storage'
import type { Session } from '@contract/session'
import { SESSION_STORAGE_KEY } from './storageKey'

// Запомнить вход: email и ключ — в стор и в хранилище, чтобы вход пережил перезагрузку.
export function rememberSession(session: Session) {
  userStore.setEmail(session.email)
  userStore.setToken(session.token)
  writeToStorage(SESSION_STORAGE_KEY, session)
}
