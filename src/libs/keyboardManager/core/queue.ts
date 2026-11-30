import type { Key, Queue } from '../types'

// Очереди всех клавиш. Очередь клавиши заводится при первой подписке на неё.
const keyToQueue: Record<Key, Queue> = {}

export function allQueuesAreEmpty(): boolean {
  return Object.values(keyToQueue).every((queue) => queue.length === 0)
}

export function getQueue(key: Key): Queue | undefined {
  return keyToQueue[key]
}

export function getOrCreateQueue(key: Key): Queue {
  const queue = getQueue(key)
  if (queue) return queue

  const newQueue: Queue = []
  keyToQueue[key] = newQueue
  return newQueue
}
