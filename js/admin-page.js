import { requireElement } from "./dom.js";
import { albums } from "./data.js";
import {
  validateNotBlank,
  validateTitleUnique,
  validateYearNotFuture,
  validateNotInFuture,
  validateAddedAfterRelease,
  validateSecondsMax,
} from "./validators.js";
import { checkField } from "./form-validation.js";

const form = requireElement("#album-form");
form.noValidate = true;
const rules = {
  title: [validateNotBlank, validateTitleUnique],
  imageAlt: [validateNotBlank],
  releaseYear: [validateYearNotFuture],
  addedAt: [validateNotInFuture, validateAddedAfterRelease],
  totalDuration: [validateSecondsMax],
};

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
  } else {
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
