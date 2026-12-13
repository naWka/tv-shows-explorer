import { randomUUID } from 'node:crypto'
import type { Session } from '../../contract/session.ts'
import { writeSession } from '../stores/sessions.ts'
import type { Outcome } from '../types/outcome.ts'

// Войти по email: пароля нет, каждый вход открывает новую сессию. Заводить пользователя не нужно: избранное лежит
// по email, и прежний список находится сам.
// Ключ — случайная строка, а не сам email: выход его отзывает, и по адресу чужой ключ не угадать.
export function logIn(email: string): Outcome<Session> {
  const token = randomUUID()
  writeSession(token, email)
  return { status: 'success', data: { email, token } }
}
