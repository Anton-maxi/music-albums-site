import { formatPrice } from './format.js';
import { formatDate } from './format.js';
import { buildDetailsUrl } from './format.js';
import { createHighlightedText } from './highlight.js';
export const GENRE_LABELS = {
    'rock': 'Рок',
    'electronic': 'Електроніка',
    'hip-hop': 'Хіп-хоп',
    'jazz': 'Джаз',
    'folk': 'Фолк'
};
export function createCard(item, template, query) {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('.card');
    const detailsUrl = buildDetailsUrl(item.id);
    card.dataset.id = item.id;
    card.dataset.inStock = String(item.inStock);
    const title = card.querySelector('.card__title-link');
    title.replaceChildren(...createHighlightedText(item.title, query));
    title.href = detailsUrl;
    card.querySelector('.card__artist').textContent = item.artist;
    card.querySelector('.card__cover').src = item.coverFile;
    card.querySelector('.card__cover').srcset = `${item.coverSmall} 300w, ${item.coverFile} ${item.coverWidth}w`;
    card.querySelector('.card__cover').alt = item.imageAlt;
    card.querySelector('.card__key-track').textContent = item.keyTrack;
    card.querySelector('.card__link-title').textContent = item.title;
    card.querySelector('.card__link').href = detailsUrl;
    card.querySelector('.card__text').textContent = item.description;
    const genre = card.querySelector('.card__genre');
    genre.textContent = `Жанр: ${GENRE_LABELS[item.genre] || item.genre}`;
    genre.dataset.genre = item.genre;
    const status = card.querySelector('.card__status');
    status.textContent = item.isOriginal ? 'Оригінал' : 'Перевидання';
    status.dataset.original = item.isOriginal ? 'yes' : 'no';
    card.querySelector('.card__stock').textContent = item.inStock ? 'В наявності' : 'Немає в наявності';
    const price = card.querySelector('.card__price-value');
    price.textContent = formatPrice(item.price);
    price.value = item.price;
    const trackCount = card.querySelector('.card__track-count');
    trackCount.textContent = item.trackCount;
    trackCount.value = item.trackCount;
    const year = card.querySelector('.card__year-value');
    year.textContent = item.releaseYear;
    year.dateTime = item.releaseYear;
    const addedAt = card.querySelector('.card__added-value');
    addedAt.textContent = formatDate(item.addedAt);
    addedAt.dateTime = item.addedAt;
    const description = card.querySelector('.card__text');
    description.id = `description-${item.id}`;
    card.querySelector('[data-action="toggle-description"]').setAttribute('aria-controls', description.id);
    return fragment.firstElementChild;
}
//# sourceMappingURL=card.js.map