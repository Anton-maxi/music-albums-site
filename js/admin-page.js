import { requireElement } from "./dom.js";
import { albums } from "./data.js";
import { validateForm, renderErrorSummary, ALBUM_RULES, showParseError, } from "./form-validation.js";
import { formDataToItem } from "./form-data.js";
import { createCard } from "./card.js";
import { watchForm } from "./form-events.js";
const form = requireElement("#album-form", HTMLFormElement);
form.noValidate = true;
const preview = requireElement(".preview", HTMLElement);
const previewList = requireElement(".preview__list", HTMLUListElement);
const previewJson = requireElement(".preview__json", HTMLPreElement);
const template = requireElement("#card-template", HTMLTemplateElement);
function getContext() {
    const releaseYear = requireElement("#releaseYear", HTMLInputElement);
    return {
        items: albums,
        currentId: null,
        today: new Date().toLocaleDateString("sv-SE"),
        releaseYear: releaseYear.value,
    };
}
watchForm(form, ALBUM_RULES, getContext);
const summary = requireElement(".error-summary", HTMLDivElement);
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = validateForm(form, ALBUM_RULES, getContext());
    renderErrorSummary(summary, errors);
    if (errors.length > 0)
        return;
    const result = formDataToItem(new FormData(form));
    if (result.ok === false) {
        showParseError(form, summary, result.field);
        return;
    }
    const item = { id: crypto.randomUUID(), ...result.item };
    previewList.replaceChildren(createCard(item, template, ""));
    previewJson.textContent = JSON.stringify(item, null, 2);
    preview.hidden = false;
});
//# sourceMappingURL=admin-page.js.map