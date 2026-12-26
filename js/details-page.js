import { requireElement } from "./dom.js";
import { renderDetails, renderNotFound, renderRelated, renderReviews, } from "./details.js";
import { readItemId } from "./url-state.js";
import { loadDetails } from "./details-loader.js";
import { NotFoundError } from "./errors.js";
import { startFeedback } from "./feedback.js";
import { handleCatalogClick } from "./actions.js";
import { createMockService, readMockOptions } from "./mock-service.js";
const container = requireElement(".details", HTMLDivElement);
const template = requireElement("#details-template", HTMLTemplateElement);
const errorTemplate = requireElement("#load-error-template", HTMLTemplateElement);
const cardTemplate = requireElement("#card-template", HTMLTemplateElement);
const status = requireElement(".details__load-status", HTMLParagraphElement);
const notFoundTemplate = requireElement("#not-found-template", HTMLTemplateElement);
const title = requireElement(".details__title", HTMLHeadingElement);
const breadcrumb = requireElement(".site-breadcrumbs__current", HTMLLIElement);
function showTitle(text) {
    document.title = `${text} – Музичні альбоми`;
    title.textContent = text;
    breadcrumb.textContent = text;
}
async function openDetails(service, id) {
    const startedAt = performance.now();
    status.textContent = "Завантаження…";
    try {
        const data = await loadDetails(service, id);
        renderDetails(data.item, container, template);
        renderReviews(data.reviews, container);
        renderRelated(data.related, container, cardTemplate);
        startFeedback(data.item);
        showTitle(data.item.title);
    }
    catch (error) {
        if (error instanceof NotFoundError) {
            renderNotFound(container, notFoundTemplate);
            showTitle("Позицію не знайдено");
        }
        else {
            renderNotFound(container, errorTemplate);
            showTitle("Не вдалося завантажити альбом");
            console.error(error);
        }
    }
    status.textContent = "";
    const time = Math.round(performance.now() - startedAt);
    console.log(`Завантаження сторінки деталей: ${time} мс`);
}
container.addEventListener("click", (event) => {
    handleCatalogClick(event, container);
});
void openDetails(createMockService(readMockOptions(window.location.search)), readItemId(window.location.search) ?? "");
//# sourceMappingURL=details-page.js.map