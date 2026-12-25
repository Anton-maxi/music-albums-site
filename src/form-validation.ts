import { requireElement } from "./dom.js";
import { getFields } from "./form-fields.js";
import type { FormField } from "./form-fields.js";
import { isFormField } from "./form-fields.js";
import { getNativeMessage } from "./messages.js";
import { RULES } from "./validators.js";
import type { ValidationContext, Validator } from "./types/validation.js";

export type RuleMap = ReadonlyMap<string, readonly Validator[]>;

export const ALBUM_RULES: RuleMap = new Map(Object.entries(RULES));

export function getRules(rules: RuleMap, name: string): readonly Validator[] {
  return rules.get(name) ?? [];
}

export function showFieldError(field: FormField, message: string): void {
  requireElement(`#${field.name}-error`, HTMLParagraphElement).textContent =
    message;
  field.setAttribute("aria-invalid", "true");
}

export function clearFieldError(field: FormField): void {
  const errorElement = requireElement(
    `#${field.name}-error`,
    HTMLParagraphElement,
  );
  errorElement.textContent = "";
  field.removeAttribute("aria-invalid");
}

export function validateField(
  field: FormField,
  rules: RuleMap,
  context: ValidationContext,
): string {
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

export function checkField(
  field: FormField,
  rules: RuleMap,
  context: ValidationContext,
): string {
  const message = validateField(field, rules, context);
  if (message !== "") {
    showFieldError(field, message);
  } else {
    clearFieldError(field);
  }
  return message;
}

export interface FieldError {
  field: FormField;
  message: string;
}

export function validateForm(
  form: HTMLFormElement,
  rules: RuleMap,
  context: ValidationContext,
): FieldError[] {
  const errors: FieldError[] = [];
  const checked = new Set<string>();
  for (const field of getFields(form)) {
    if (
      field.name === "" ||
      field.type === "hidden" ||
      checked.has(field.name)
    ) {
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

function getFieldLabel(field: FormField): string {
  if (field.type === "radio") {
    const legend = field.closest("fieldset")?.querySelector("legend");
    return `${legend?.textContent.trim() ?? field.name}:`;
  }
  return field.labels?.[0]?.textContent.trim() ?? field.name;
}

export function renderErrorSummary(
  summary: HTMLElement,
  errors: readonly FieldError[],
): void {
  if (errors.length === 0) {
    summary.hidden = true;
    return;
  }
  const title = requireElement(
    ".error-summary__title",
    HTMLHeadingElement,
    summary,
  );
  title.textContent = `У формі є помилки: ${errors.length}`;
  const list = requireElement(
    ".error-summary__list",
    HTMLUListElement,
    summary,
  );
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

export function showParseError(
  form: HTMLFormElement,
  summary: HTMLElement,
  name: string,
): void {
  const field = form.elements.namedItem(name);
  if (!(field instanceof Element) || !isFormField(field)) return;
  const message = "Недопустиме значення";
  showFieldError(field, message);
  renderErrorSummary(summary, [{ field, message }]);
}
