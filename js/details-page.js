import { albums } from "./data.js";
import { requireElement } from "./dom.js";
import { renderDetails, renderNotFound } from "./details.js";
import { lookupItem } from "./collection.js";
const container = requireElement(".details", HTMLDivElement);
const template = requireElement("#details-template", HTMLTemplateElement);
const notFoundTemplate = requireElement("#not-found-template", HTMLTemplateElement);
const title = requireElement(".details__title", HTMLHeadingElement);
const breadcrumb = requireElement(".site-breadcrumbs__current", HTMLLIElement);
function readItemId(search) {
    return new URLSearchParams(search).get("id");
}
const result = lookupItem(albums, readItemId(window.location.search));
switch (result.status) {
    case "found":
        renderDetails(result.item, container, template);
        document.title = `${result.item.title} – Музичні альбоми`;
        title.textContent = result.item.title;
        breadcrumb.textContent = result.item.title;
        break;
    case "not-found":
        renderNotFound(container, notFoundTemplate);
        document.title = "Позицію не знайдено – Музичні альбоми";
        title.textContent = "Позицію не знайдено";
        breadcrumb.textContent = "Позицію не знайдено";
        break;
}
//# sourceMappingURL=details-page.js.map