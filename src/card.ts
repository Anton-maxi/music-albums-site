import {
  formatPrice,
  formatDate,
  buildDetailsUrl,
  genreLabel,
} from "./format.js";
import { createHighlightedText } from "./highlight.js";
import { requireElement } from "./dom.js";
import type { Album } from "./types/album.js";

export function createCard(
  item: Album,
  template: HTMLTemplateElement,
  query: string,
): HTMLLIElement {
  const fragment = document.importNode(template.content, true);
  const listItem = requireElement(".catalog__item", HTMLLIElement, fragment);
  const card = requireElement(".card", HTMLElement, listItem);
  const detailsUrl = buildDetailsUrl(item.id);

  card.dataset.id = item.id;
  card.dataset.inStock = String(item.inStock);
  const title = requireElement(".card__title-link", HTMLAnchorElement, card);
  title.replaceChildren(...createHighlightedText(item.title, query));
  title.href = detailsUrl;
  requireElement(".card__artist", HTMLSpanElement, card).textContent =
    item.artist;
  const cover = requireElement(".card__cover", HTMLImageElement, card);
  if (item.coverFile !== null) {
    cover.src = item.coverFile;
    cover.alt = item.imageAlt;
  }
  if (item.coverSmall !== null && item.coverWidth !== null) {
    cover.srcset = `${item.coverSmall} 300w, ${item.coverFile} ${item.coverWidth}w`;
  }

  requireElement(".card__key-track", HTMLSpanElement, card).textContent =
    item.keyTrack;
  requireElement(".card__link-title", HTMLSpanElement, card).textContent =
    item.title;
  requireElement(".card__link", HTMLAnchorElement, card).href = detailsUrl;
  const description = requireElement(".card__text", HTMLParagraphElement, card);
  description.textContent = item.description;
  const genre = requireElement(".card__genre", HTMLParagraphElement, card);
  genre.textContent = `Жанр: ${genreLabel(item.genre)}`;
  genre.dataset.genre = item.genre;

  const status = requireElement(".card__status", HTMLParagraphElement, card);
  status.textContent = item.isOriginal ? "Оригінал" : "Перевидання";
  status.dataset.original = item.isOriginal ? "yes" : "no";
  requireElement(".card__stock", HTMLParagraphElement, card).textContent =
    item.inStock ? "В наявності" : "Немає в наявності";
  const price = requireElement(".card__price-value", HTMLDataElement, card);
  price.textContent = formatPrice(item.price);
  price.value = String(item.price);

  const trackCount = requireElement(
    ".card__track-count",
    HTMLDataElement,
    card,
  );
  trackCount.textContent = String(item.trackCount);
  trackCount.value = String(item.trackCount);
  const year = requireElement(".card__year-value", HTMLTimeElement, card);
  year.textContent = String(item.releaseYear);
  year.dateTime = String(item.releaseYear);
  const addedAt = requireElement(".card__added-value", HTMLTimeElement, card);
  addedAt.textContent = formatDate(item.addedAt);
  addedAt.dateTime = item.addedAt;

  description.id = `description-${item.id}`;
  requireElement(
    '[data-action="toggle-description"]',
    HTMLButtonElement,
    card,
  ).setAttribute("aria-controls", description.id);
  return listItem;
}
