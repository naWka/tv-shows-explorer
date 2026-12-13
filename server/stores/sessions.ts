// Ключ сессии → email владельца. Только хранит: ключ создаёт таска входа.
const sessions: Record<string, string> = {}

/** Email владельца сессии. undefined — такой сессии нет: не входили, вышли или сервер её забыл. */
export function readSession(token: string): string | undefined {
  return sessions[token]
}

export function writeSession(token: string, email: string) {
  sessions[token] = email
}

export function deleteSession(token: string) {
  delete sessions[token]
}
