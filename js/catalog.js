import { createCard } from './card.js';

export function createEmptyState() {
  const emptyState = document.createElement('li');
  emptyState.className = 'catalog__empty';
  emptyState.textContent = 'Альбомів не знайдено';
  return emptyState;
}

export function renderCatalog(items, list, template) {
    if (items.length === 0) {
        list.replaceChildren(createEmptyState());
        return 0;
    }
    else {
        const cards = items.map(item => createCard(item, template));
        list.replaceChildren(...cards);
        return items.length;
    }
}