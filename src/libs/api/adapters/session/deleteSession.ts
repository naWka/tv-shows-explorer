import { requestJson } from '../../core/client'

export async function deleteSession(): Promise<void> {
  await requestJson('/session', { method: 'DELETE' })
}
