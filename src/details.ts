import {
  formatPrice,
  formatDate,
  formatDuration,
  formatDurationIso,
  genreLabel,
} from "./format.js";
import { requireElement } from "./dom.js";
import type { Album, Track } from "./types/album.js";
import type { Review } from "./types/review.js";
import { createCard } from "./card.js";

function createTrackRow(track: Track): HTMLTableRowElement {
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.textContent = String(track.number);
  td.className = "table__cell";
  const th = document.createElement("th");
  th.className = "table__head";
  th.scope = "row";
  th.textContent = track.title;
  const time = document.createElement("time");
  time.textContent = formatDuration(track.duration);
  time.dateTime = formatDurationIso(track.duration);
  const tdTime = document.createElement("td");
  tdTime.className = "table__cell table__cell--duration";
  tdTime.appendChild(time);
  tr.appendChild(td);
  tr.appendChild(th);
  tr.appendChild(tdTime);

  return tr;
}

export function renderDetails(
  item: Album,
  root: HTMLElement,
  template: HTMLTemplateElement,
): void {
  const fragment = document.importNode(template.content, true);
  const cover = requireElement(".details__cover", HTMLImageElement, fragment);
  if (item.coverFile !== null) {
    cover.src = item.coverFile;
    cover.alt = item.imageAlt;
  }
  if (item.coverSmall !== null && item.coverWidth !== null) {
    cover.srcset = `${item.coverSmall} 300w, ${item.coverFile} ${item.coverWidth}w`;
  }
  requireElement(".cover__caption", HTMLElement, fragment).textContent =
    `Обкладинка альбому «${item.title}», ${item.releaseYear}`;
  requireElement(".details__artist", HTMLElement, fragment).textContent =
    item.artist;
  const year = requireElement(".details__year", HTMLTimeElement, fragment);
  year.textContent = String(item.releaseYear);
  year.dateTime = String(item.releaseYear);
  const genre = requireElement(".details__genre", HTMLElement, fragment);
  genre.textContent = genreLabel(item.genre);
  genre.dataset.genre = item.genre;
  const trackCount = requireElement(
    ".details__track-count",
    HTMLDataElement,
    fragment,
  );
  trackCount.textContent = String(item.trackCount);
  trackCount.value = String(item.trackCount);
  requireElement(".details__key-track", HTMLElement, fragment).textContent =
    item.keyTrack;
  requireElement(".details__record-label", HTMLElement, fragment).textContent =
    item.label ?? "–";
  const edition = requireElement(".details__edition", HTMLElement, fragment);
  edition.textContent = item.isOriginal ? "Оригінал" : "Перевидання";
  edition.dataset.original = item.isOriginal ? "yes" : "no";
  requireElement(".details__code", HTMLElement, fragment).textContent =
    item.albumCode;
  const price = requireElement(".details__price", HTMLDataElement, fragment);
  price.textContent = formatPrice(item.price);
  price.value = String(item.price);
  requireElement(
    ".details__description",
    HTMLParagraphElement,
    fragment,
  ).textContent = item.description;
  requireElement(".details__stock", HTMLElement, fragment).textContent =
    item.inStock ? "В наявності" : "Немає в наявності";
  const added = requireElement(".details__added", HTMLTimeElement, fragment);
  added.textContent = formatDate(item.addedAt);
  added.dateTime = item.addedAt;

  const tbody = requireElement(
    ".details__tracks",
    HTMLTableSectionElement,
    fragment,
  );
  tbody.replaceChildren(...item.tracks.map(createTrackRow));

  root.replaceChildren(fragment);
}

export function renderNotFound(
  root: HTMLElement,
  template: HTMLTemplateElement,
): void {
  const fragment = document.importNode(template.content, true);
  root.replaceChildren(fragment);
}

function createReview(review: Review): HTMLElement {
  const article = document.createElement("article");
  article.className = "review";
  const author = document.createElement("h3");
  author.className = "review__author";
  author.textContent = `${review.author}, оцінка ${review.rating} з 5`;
  const text = document.createElement("p");
  text.textContent = review.text;
  const date = document.createElement("time");
  date.className = "review__date";
  date.dateTime = review.date;
  date.textContent = formatDate(review.date);
  article.append(author, text, date);
  return article;
}

export function renderReviews(
  reviews: readonly Review[] | null,
  root: HTMLElement,
): void {
  const box = requireElement(".details__reviews", HTMLDivElement, root);
  if (reviews === null) {
    box.textContent = "Рецензії тимчасово недоступні";
  } else if (reviews.length === 0) {
    box.textContent = "Рецензій поки немає";
  } else {
    box.replaceChildren(...reviews.map(createReview));
  }
}

export function renderRelated(
  items: readonly Album[],
  root: HTMLElement,
  template: HTMLTemplateElement,
): void {
  const list = requireElement(".details__related", HTMLUListElement, root);
  const empty = requireElement(
    ".details__related-empty",
    HTMLParagraphElement,
    root,
  );

  list.replaceChildren(
    ...items.slice(0, 3).map((item) => createCard(item, template, "")),
  );
  list.hidden = items.length === 0;
  empty.hidden = items.length > 0;
}
