import { makeAutoObservable } from 'mobx'
import type { ShownResult } from '@app-types/shownResult'

// Только поля и сеттеры: что и когда в них писать, решают таски.
class SearchStore {
  query = ''
  /** Выдача на экране целиком. null — выдачи нет: ещё не искали, поле очистили или поиск не удался. */
  shown: ShownResult | null = null
  /** Номер выдачи: растёт с каждой новой выдачей, по нему карточки включаются заново. Живёт отдельно: переживает очистку. */
  resultId = 0

  constructor() {
    makeAutoObservable(this)
  }

  setQuery(query: string) {
    this.query = query
  }

  setShown(shown: ShownResult | null) {
    this.shown = shown
  }

  setResultId(id: number) {
    this.resultId = id
  }
}

export const searchStore = new SearchStore()
