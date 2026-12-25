import { requireElement } from "./dom.js";
import { albums } from "./data.js";
import { RULES } from "./validators.js";
import { checkField, validateForm, renderErrorSummary, } from "./form-validation.js";
import { formDataToItem } from "./form-data.js";
import { createCard } from "./card.js";
const form = requireElement("#album-form", HTMLFormElement);
form.noValidate = true;
const preview = requireElement(".preview", HTMLElement);
const previewList = requireElement(".preview__list", HTMLUListElement);
const previewJson = requireElement(".preview__json", HTMLPreElement);
const template = requireElement("#card-template", HTMLTemplateElement);
const rules = RULES;
function getContext() {
    return {
        items: albums,
        currentId: null,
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
    const item = formDataToItem(new FormData(form), crypto.randomUUID());
    previewList.replaceChildren(createCard(item, template, ""));
    previewJson.textContent = JSON.stringify(item, null, 2);
    preview.hidden = false;
});
//# sourceMappingURL=admin-page.js.map