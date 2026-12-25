import { isFormField } from "./form-fields.js";
import type { FormField } from "./form-fields.js";
import { checkField } from "./form-validation.js";
import type { RuleMap } from "./form-validation.js";
import type { ValidationContext } from "./types/validation.js";

function getEventField(event: Event): FormField | null {
  const target = event.target;
  if (!(target instanceof Element) || !isFormField(target)) return null;
  return target.name === "" ? null : target;
}

export function watchForm(
  form: HTMLFormElement,
  rules: RuleMap,
  getContext: () => ValidationContext,
): void {
  function checkDependentField(field: FormField): void {
    if (field.name !== "releaseYear") return;
    const addedAt = form.elements.namedItem("addedAt");
    if (!(addedAt instanceof HTMLInputElement)) return;
    if (addedAt.getAttribute("aria-invalid") === "true") {
      checkField(addedAt, rules, getContext());
    }
  }

  form.addEventListener("focusout", (event) => {
    const field = getEventField(event);
    if (field === null) return;
    checkField(field, rules, getContext());
    checkDependentField(field);
  });

  form.addEventListener("input", (event) => {
    const field = getEventField(event);
    if (field === null) return;
    if (field.getAttribute("aria-invalid") === "true") {
      checkField(field, rules, getContext());
    }
    checkDependentField(field);
  });

  form.addEventListener("change", (event) => {
    const field = getEventField(event);
    if (field === null) return;
    if (field.matches('select, [type="checkbox"], [type="radio"]')) {
      checkField(field, rules, getContext());
    }
  });
}
