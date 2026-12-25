import {
  formatPrice,
  formatDate,
  formatDuration,
  formatDurationIso,
  genreLabel,
} from "./format.js";
import { requireElement } from "./dom.js";
import type { Album, Track } from "./types/album.js";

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
