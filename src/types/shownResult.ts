import type { ShowsPage } from '@contract/showsPage'

/**
 * Выдача, которая сейчас на экране, целиком: страница от сервера, запрос, по которому она найдена,
 * и признак новизны. isNew — выдача только что пришла и её ещё не листали и не фильтровали:
 * пока это так, карточки включаются с анимацией.
 */
export type ShownResult = { result: ShowsPage; query: string; isNew: boolean }
