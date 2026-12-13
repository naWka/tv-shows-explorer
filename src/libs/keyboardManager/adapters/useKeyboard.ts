import { useCallback, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { addCallback } from '../core/callback'
import type { Callback, Key, WrappedCallback } from '../types'

// Клавиатура приложения: одно нажатие — один обработчик, тот, что подписался последним (стек на каждую клавишу).
// core — без React, adapters — под React. Устройство — курс Keyboard Solution, части 3 и 4.

type Props = {
  key: Key
  callback: Callback
  /** Снять подписку, не убирая компонент со страницы. */
  disabled?: boolean
}

// Хранилища у модуля нет, useSyncExternalStore нужен только ради подписки и отписки — снимок всегда null.
const getSnapshot = () => null

// Счётчик рендеров подписчиков: даёт каждой подписке её order.
let lastOrder = 0

// Нажатие клавиши key вызывает callback, если среди подписок на эту клавишу компонент появился последним.
export function useKeyboard({ key, callback, disabled = false }: Props) {
  const wrappedCallback = useRef<WrappedCallback>(null)
  // Колбэк свежий каждый рендер, а место в очереди прежнее: в очереди лежит обёртка, она не меняется.
  // У автора запись прямо в рендере; здесь в эффекте — рендер, который React выбросил, не подменит колбэк.
  useLayoutEffect(() => {
    wrappedCallback.current = { callback }
  })

  // Номер берётся в рендере: родитель рендерится раньше ребёнка, хотя подписывается позже — эффекты идут снизу
  // вверх. У автора подписка просто вставала наверх, и родитель с ребёнком, появившиеся вместе, вставали наоборот:
  // Esc закрывал родителя. Новая клавиша или disabled — новый номер, подписка уходит наверх.
  const subscription = useMemo(() => ({ key, disabled, order: ++lastOrder }), [key, disabled])

  // Подписка через useSyncExternalStore, а не useMemo + useEffect: в StrictMode React рендерит компонент дважды,
  // и у автора подписка первого рендера оставалась в очереди навсегда (Keyboard Solution, часть 4).
  const subscribe = useCallback(() => {
    if (subscription.disabled) return () => {}
    return addCallback({ key: subscription.key, order: subscription.order, wrappedCallback })
  }, [subscription])

  useSyncExternalStore(subscribe, getSnapshot)
}
