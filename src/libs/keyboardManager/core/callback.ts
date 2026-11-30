import type { Key, Queue, WrappedCallbackRef } from '../types'
import { addEventListener, removeEventListener } from './event'
import { allQueuesAreEmpty, getOrCreateQueue } from './queue'

type AddParams = { key: Key; wrappedCallback: WrappedCallbackRef; order: number }
type RemoveParams = { queue: Queue; wrappedCallback: WrappedCallbackRef }

// Ставит колбэк в очередь клавиши по его order и отдаёт функцию, которая его уберёт. Слушатель keydown один на всё
// приложение и висит, только пока есть хоть одна подписка.
export function addCallback({ key, wrappedCallback, order }: AddParams) {
  const needAddEventListener = allQueuesAreEmpty()

  // Встаёт под первую подписку, чей подписчик появился позже: подписки приходят не в том порядке, в каком
  // появились подписчики, — у React ребёнок подписывается раньше родителя.
  const queue = getOrCreateQueue(key)
  const later = queue.findIndex((entry) => entry.order > order)
  queue.splice(later === -1 ? queue.length : later, 0, { order, wrappedCallback })

  if (needAddEventListener) addEventListener()

  return () => removeCallback({ queue, wrappedCallback })
}

// Убирает именно эту подписку, где бы в очереди она ни стояла: обёртка у каждой подписки своя.
function removeCallback({ queue, wrappedCallback }: RemoveParams) {
  const index = queue.findIndex((entry) => entry.wrappedCallback === wrappedCallback)
  if (index > -1) queue.splice(index, 1)

  if (allQueuesAreEmpty()) removeEventListener()
}
