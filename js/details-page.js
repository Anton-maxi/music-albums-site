import { albums } from "./data.js";
import { requireElement } from "./dom.js";
import { renderDetails, renderNotFound } from "./details.js";
import { lookupItem } from "./collection.js";
const container = requireElement(".details");
const template = requireElement("#details-template");
const notFoundTemplate = requireElement("#not-found-template");
const title = requireElement(".details__title");
const breadcrumb = requireElement(".site-breadcrumbs__current");
const id = new URLSearchParams(window.location.search).get("id");
const result = lookupItem(albums, id);
if (result.status === "not-found") {
    renderNotFound(container, notFoundTemplate);
    document.title = "Позицію не знайдено – Музичні альбоми";
    title.textContent = "Позицію не знайдено";
    breadcrumb.textContent = "Позицію не знайдено";
}
else {
    const album = result.item;
    renderDetails(album, container, template);
    document.title = `${album.title} – Музичні альбоми`;
    title.textContent = album.title;
    breadcrumb.textContent = album.title;
}
//# sourceMappingURL=details-page.js.map