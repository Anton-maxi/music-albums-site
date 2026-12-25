import { renderNotFound } from "./details.js";
import { requireElement } from "./dom.js";
import { albums } from "./data.js";
import { lookupItem } from "./collection.js";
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
const result = lookupItem(albums, readItemId(window.location.search));
switch (result.status) {
    case "found":
        title.textContent = `Редагування: ${result.item.title}`;
        breadcrumb.textContent = result.item.title;
        startEditing(result.item);
        break;
    case "not-found":
        renderNotFound(container, notFoundTemplate);
        title.textContent = "Альбом не знайдено";
        breadcrumb.textContent = "Альбом не знайдено";
        break;
}
function startEditing(album) {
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
            items: albums,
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