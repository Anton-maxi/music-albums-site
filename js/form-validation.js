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
  if (message !== ''){
    showFieldError(field, message);
  }
  else{
    clearFieldError(field);
  }
  return message;
}