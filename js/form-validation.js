import { requireElement } from "./dom.js";
import { getFields } from "./form-fields.js";
import { isFormField } from "./form-fields.js";
import { getNativeMessage } from "./messages.js";
import { RULES } from "./validators.js";
export const ALBUM_RULES = new Map(Object.entries(RULES));
export function getRules(rules, name) {
    return rules.get(name) ?? [];
}
export function showFieldError(field, message) {
    requireElement(`#${field.name}-error`, HTMLParagraphElement).textContent =
        message;
    field.setAttribute("aria-invalid", "true");
}
export function clearFieldError(field) {
    const errorElement = requireElement(`#${field.name}-error`, HTMLParagraphElement);
    errorElement.textContent = "";
    field.removeAttribute("aria-invalid");
}
export function validateField(field, rules, context) {
    field.setCustomValidity("");
    const nativeMessage = getNativeMessage(field);
    if (nativeMessage !== "") {
        return nativeMessage;
    }
    for (const rule of getRules(rules, field.name)) {
        const message = rule(field.value, context);
        if (message !== "") {
            field.setCustomValidity(message);
            return message;
        }
    }
    return "";
}
export function checkField(field, rules, context) {
    const message = validateField(field, rules, context);
    if (message !== "") {
        showFieldError(field, message);
    }
    else {
        clearFieldError(field);
    }
    return message;
}
export function validateForm(form, rules, context) {
    const errors = [];
    const checked = new Set();
    for (const field of getFields(form)) {
        if (field.name === "" ||
            field.type === "hidden" ||
            checked.has(field.name)) {
            continue;
        }
        checked.add(field.name);
        const message = checkField(field, rules, context);
        if (message !== "") {
            errors.push({ field: field, message: message });
        }
    }
    return errors;
}
function getFieldLabel(field) {
    if (field.type === "radio") {
        const legend = field.closest("fieldset")?.querySelector("legend");
        return `${legend?.textContent.trim() ?? field.name}:`;
    }
    return field.labels?.[0]?.textContent.trim() ?? field.name;
}
export function renderErrorSummary(summary, errors) {
    if (errors.length === 0) {
        summary.hidden = true;
        return;
    }
    const title = requireElement(".error-summary__title", HTMLHeadingElement, summary);
    title.textContent = `У формі є помилки: ${errors.length}`;
    const list = requireElement(".error-summary__list", HTMLUListElement, summary);
    const items = errors.map((error) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${error.field.id}`;
        link.textContent = `${getFieldLabel(error.field)} ${error.message}`;
        item.append(link);
        return item;
    });
    list.replaceChildren(...items);
    summary.hidden = false;
    summary.focus();
}
export function showParseError(form, summary, name) {
    const field = form.elements.namedItem(name);
    if (!(field instanceof Element) || !isFormField(field))
        return;
    const message = "Недопустиме значення";
    showFieldError(field, message);
    renderErrorSummary(summary, [{ field, message }]);
}
//# sourceMappingURL=form-validation.js.map