// Хранилище браузера, которое переживает перезагрузку: значение по ключу. Значение лежит JSON-ом, поэтому чтение
// и запись живут в одном файле. Что лежит под ключом, модуль не знает: тип задаёт тот, кто читает.

/** null — под ключом ничего нет. */
export function readFromStorage(key: string): unknown {
  const saved = localStorage.getItem(key)
  return saved === null ? null : JSON.parse(saved)
}

export function writeToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeFromStorage(key: string) {
  localStorage.removeItem(key)
}
