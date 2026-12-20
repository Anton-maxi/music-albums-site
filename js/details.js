import { formatPrice, formatDate, formatDuration, formatDurationIso, } from "./format.js";
import { GENRE_LABELS } from "./card.js";
function createTrackRow(track) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.textContent = track.number;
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
export function renderDetails(item, root, template) {
    const fragment = template.content.cloneNode(true);
    const cover = fragment.querySelector(".details__cover");
    cover.src = item.coverFile;
    cover.srcset = `${item.coverSmall} 300w, ${item.coverFile} ${item.coverWidth}w`;
    cover.alt = item.imageAlt;
    fragment.querySelector(".cover__caption").textContent =
        `Обкладинка альбому «${item.title}», ${item.releaseYear}`;
    const artist = fragment.querySelector(".details__artist");
    artist.textContent = item.artist;
    const year = fragment.querySelector(".details__year");
    year.textContent = item.releaseYear;
    year.dateTime = item.releaseYear;
    const genre = fragment.querySelector(".details__genre");
    genre.textContent = `${GENRE_LABELS[item.genre] || item.genre}`;
    genre.dataset.genre = item.genre;
    const trackCount = fragment.querySelector(".details__track-count");
    trackCount.textContent = item.trackCount;
    trackCount.value = item.trackCount;
    const keyTrack = fragment.querySelector(".details__key-track");
    keyTrack.textContent = item.keyTrack;
    const recordLabel = fragment.querySelector(".details__record-label");
    recordLabel.textContent = item.label ?? "–";
    const edition = fragment.querySelector(".details__edition");
    edition.textContent = item.isOriginal ? "Оригінал" : "Перевидання";
    edition.dataset.original = item.isOriginal ? "yes" : "no";
    const albumCode = fragment.querySelector(".details__code");
    albumCode.textContent = item.albumCode;
    albumCode.value = item.albumCode;
    const price = fragment.querySelector(".details__price");
    price.textContent = formatPrice(item.price);
    price.value = item.price;
    const description = fragment.querySelector(".details__description");
    description.textContent = item.description;
    description.value = item.description;
    const stock = fragment.querySelector(".details__stock");
    stock.textContent = item.inStock ? "В наявності" : "Немає в наявності";
    const added = fragment.querySelector(".details__added");
    added.textContent = formatDate(item.addedAt);
    added.dateTime = item.addedAt;
    const tbody = fragment.querySelector(".details__tracks");
    tbody.replaceChildren(...item.tracks.map(createTrackRow));
    root.replaceChildren(fragment);
}
export function renderNotFound(root, template) {
    const fragment = template.content.cloneNode(true);
    root.replaceChildren(fragment);
}
//# sourceMappingURL=details.js.map