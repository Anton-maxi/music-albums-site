import { renderNotFound } from "./details.js";
import { requireElement } from "./dom.js";
import { albums } from "./data.js";
import { fillForm, formDataToItem } from "./form-data.js";
import { createCard } from "./card.js";
import { checkField, validateForm, renderErrorSummary, showParseError, ALBUM_RULES, clearFieldError, } from "./form-validation.js";
const container = requireElement(".admin-edit", HTMLDivElement);
const notFoundTemplate = requireElement("#not-found-template", HTMLTemplateElement);
const title = requireElement(".admin-edit__title", HTMLHeadingElement);
const breadcrumb = requireElement(".site-breadcrumbs__current", HTMLLIElement);
const id = new URLSearchParams(window.location.search).get("id");
const album = albums.find((album) => album.id === id);
if (album === undefined) {
    renderNotFound(container, notFoundTemplate);
    title.textContent = "Альбом не знайдено";
    breadcrumb.textContent = "Альбом не знайдено";
}
else {
    title.textContent = `Редагування: ${album.title}`;
    breadcrumb.textContent = album.title;
    startEditing(album);
}
function startEditing(album) {
    const form = requireElement("#album-edit-form", HTMLFormElement);
    fillForm(form, album);
    form.noValidate = true;
    const preview = requireElement(".preview", HTMLElement);
    const previewList = requireElement(".preview__list", HTMLUListElement);
    const previewJson = requireElement(".preview__json", HTMLPreElement);
    const template = requireElement("#card-template", HTMLTemplateElement);
    const rules = ALBUM_RULES;
    function getContext() {
        return {
            items: albums,
            currentId: album.id,
            today: new Date().toLocaleDateString("sv-SE"),
            releaseYear: form.elements.releaseYear.value,
        };
    }
    function checkDependentField(field) {
        if (field.name === "releaseYear") {
            const addedAt = form.elements.addedAt;
            if (addedAt.getAttribute("aria-invalid") === "true") {
                checkField(addedAt, rules, getContext());
            }
        }
    }
    form.addEventListener("focusout", (event) => {
        const field = event.target;
        if (field.name === "") {
            return;
        }
        else {
            checkField(field, rules, getContext());
            checkDependentField(field);
        }
    });
    form.addEventListener("input", (event) => {
        const field = event.target;
        if (field.getAttribute("aria-invalid") === "true") {
            checkField(field, rules, getContext());
        }
        checkDependentField(field);
    });
    form.addEventListener("change", (event) => {
        const field = event.target;
        if (field.matches('select, [type="checkbox"], [type="radio"]')) {
            checkField(field, rules, getContext());
        }
    });
    const summary = requireElement(".error-summary", HTMLDivElement);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const errors = validateForm(form, rules, getContext());
        renderErrorSummary(summary, errors);
        if (errors.length > 0)
            return;
        const result = formDataToItem(new FormData(form));
        if (!result.ok) {
            showParseError(form, summary, result.field);
            return;
        }
        const item = { id: album.id, ...result.item, tracks: album.tracks };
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
        for (const field of form.elements) {
            if (field.getAttribute("aria-invalid")) {
                clearFieldError(field);
                field.setCustomValidity("");
                clearFieldError(field);
            }
        }
        renderErrorSummary(summary, []);
    });
}
//# sourceMappingURL=admin-edit-page.js.map