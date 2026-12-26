import { renderNotFound } from "./details.js";
import { requireElement } from "./dom.js";
import { createMockService, readMockOptions } from "./mock-service.js";
import { NotFoundError } from "./errors.js";
import { readItemId } from "./url-state.js";
import { fillForm, formDataToItem } from "./form-data.js";
import { createCard } from "./card.js";
import { getFields } from "./form-fields.js";
import { watchForm } from "./form-events.js";
import { validateForm, renderErrorSummary, clearFieldError, showParseError, ALBUM_RULES, } from "./form-validation.js";
const container = requireElement(".admin-edit", HTMLDivElement);
const notFoundTemplate = requireElement("#not-found-template", HTMLTemplateElement);
const title = requireElement(".admin-edit__title", HTMLHeadingElement);
const breadcrumb = requireElement(".site-breadcrumbs__current", HTMLLIElement);
async function openEditor(service, id) {
    container.hidden = true;
    title.textContent = "Завантаження…";
    try {
        // обидва запити обов'язкові, тому Promise.all
        const [album, items] = await Promise.all([
            service.getItem(id),
            service.getItems(),
        ]);
        title.textContent = `Редагування: ${album.title}`;
        breadcrumb.textContent = album.title;
        startEditing(album, items);
        container.hidden = false;
    }
    catch (error) {
        if (error instanceof NotFoundError) {
            renderNotFound(container, notFoundTemplate);
            title.textContent = "Альбом не знайдено";
            breadcrumb.textContent = "Альбом не знайдено";
            container.hidden = false;
        }
        else {
            title.textContent =
                "Не вдалося завантажити альбом. Оновіть сторінку або спробуйте пізніше.";
            console.error(error);
        }
    }
}
void openEditor(createMockService(readMockOptions(window.location.search)), readItemId(window.location.search) ?? "");
function startEditing(album, items) {
    const form = requireElement("#album-edit-form", HTMLFormElement);
    fillForm(form, album);
    form.noValidate = true;
    const preview = requireElement(".preview", HTMLElement);
    const previewList = requireElement(".preview__list", HTMLUListElement);
    const previewJson = requireElement(".preview__json", HTMLPreElement);
    const template = requireElement("#card-template", HTMLTemplateElement);
    const summary = requireElement(".error-summary", HTMLDivElement);
    const releaseYear = requireElement("#releaseYear", HTMLInputElement);
    function getContext() {
        return {
            items,
            currentId: album.id,
            today: new Date().toLocaleDateString("sv-SE"),
            releaseYear: releaseYear.value,
        };
    }
    watchForm(form, ALBUM_RULES, getContext);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const errors = validateForm(form, ALBUM_RULES, getContext());
        renderErrorSummary(summary, errors);
        if (errors.length > 0)
            return;
        const parsed = formDataToItem(new FormData(form));
        if (!parsed.ok) {
            showParseError(form, summary, parsed.field);
            return;
        }
        const item = {
            id: album.id,
            ...parsed.item,
            tracks: album.tracks,
        };
        if (item.coverFile === null) {
            item.coverFile = album.coverFile;
            item.coverSmall = album.coverSmall;
            item.coverWidth = album.coverWidth;
        }
        previewList.replaceChildren(createCard(item, template, ""));
        previewJson.textContent = JSON.stringify(item, null, 2);
        preview.hidden = false;
    });
    form.addEventListener("reset", (event) => {
        event.preventDefault();
        fillForm(form, album);
        for (const field of getFields(form)) {
            if (field.getAttribute("aria-invalid") === "true") {
                clearFieldError(field);
                field.setCustomValidity("");
            }
        }
        renderErrorSummary(summary, []);
    });
}
//# sourceMappingURL=admin-edit-page.js.map