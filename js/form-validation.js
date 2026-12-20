import { getNativeMessage } from "./messages.js";
export function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`);
    errorElement.textContent = message;
    field.setAttribute("aria-invalid", "true");
}
export function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    errorElement.textContent = "";
    field.removeAttribute("aria-invalid");
}
export function validateField(field, rules, context) {
    field.setCustomValidity("");
    const nativeMessage = getNativeMessage(field);
    if (nativeMessage !== "") {
        return nativeMessage;
    }
    const fieldRules = rules[field.name] ?? [];
    for (const rule of fieldRules) {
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
    for (const field of form.elements) {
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
export function renderErrorSummary(summary, errors) {
    if (errors.length === 0) {
        summary.hidden = true;
        return;
    }
    const title = summary.querySelector(".error-summary__title");
    title.textContent = `У формі є помилки: ${errors.length}`;
    const list = summary.querySelector(".error-summary__list");
    const items = errors.map((error) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        let label;
        if (error.field.type === "radio") {
            const legend = error.field.closest("fieldset").querySelector("legend");
            label = `${legend.textContent.trim()}:`;
        }
        else {
            label = error.field.labels[0].textContent.trim();
        }
        link.href = `#${error.field.id}`;
        link.textContent = `${label} ${error.message}`;
        item.append(link);
        return item;
    });
    list.replaceChildren(...items);
    summary.hidden = false;
    summary.focus();
}
//# sourceMappingURL=form-validation.js.map