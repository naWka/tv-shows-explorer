import { getQueue } from './queue'

// Одно нажатие — один колбэк: последний в очереди этой клавиши. На большинство клавиш, например буквы в поле
// ввода, подписок нет, и нажатие проходит мимо.
function onKeyDown(event: KeyboardEvent) {
  getQueue(event.key)?.at(-1)?.wrappedCallback.current?.callback(event)
}

export function addEventListener() {
  window.addEventListener('keydown', onKeyDown)
}

export function removeEventListener() {
  window.removeEventListener('keydown', onKeyDown)
}
