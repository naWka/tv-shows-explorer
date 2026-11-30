// Значение KeyboardEvent.key: 'Escape', 'ArrowLeft', 'Enter' — полная таблица на MDN.
export type Key = KeyboardEvent['key']
export type Callback = (event: KeyboardEvent) => void

// Колбэк в обёртке. Очередь хранит ссылку на обёртку: по ней находит и убирает подписку, а колбэк внутри
// можно менять хоть каждый рендер. Тип описан без React, чтобы ядро не зависело от фреймворка; ref из useRef
// ему подходит.
export type WrappedCallback = { callback: Callback } | null
export type WrappedCallbackRef = { current: WrappedCallback }

// Подписка в очереди. order — номер в порядке появления подписчиков: чем больше, тем выше в стеке.
export type QueueEntry = { order: number; wrappedCallback: WrappedCallbackRef }

// Очередь одной клавиши — стек: нажатие вызывает подписку с самым большим order.
export type Queue = QueueEntry[]
