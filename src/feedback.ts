import { albums } from "./data.js";
import { validateCommentLength, createTrackRule } from "./validators.js";
import { validateForm, renderErrorSummary } from "./form-validation.js";
import { requireElement } from "./dom.js";
import { lookupItem } from "./collection.js";
import { readItemId } from "./url-state.js";
import { watchForm } from "./form-events.js";
import type { RuleMap } from "./form-validation.js";
import type { Album } from "./types/album.js";
import type { ValidationContext } from "./types/validation.js";

const result = lookupItem(albums, readItemId(window.location.search));
if (result.status === "found") {
  startFeedback(result.item);
}

function startFeedback(album: Album): void {
  const form = requireElement("#review-form", HTMLFormElement);
  form.noValidate = true;
  const trackSelect = requireElement("#favoriteTrack", HTMLSelectElement, form);
  for (const track of album.tracks) {
    const option = document.createElement("option");
    option.value = track.title;
    option.textContent = track.title;
    trackSelect.append(option);
  }
  const rules: RuleMap = new Map([
    ["comment", [validateCommentLength]],
    ["favoriteTrack", [createTrackRule(album.tracks)]],
  ]);

  const context: ValidationContext = {
    items: albums,
    currentId: album.id,
    today: new Date().toLocaleDateString("sv-SE"),
    releaseYear: "",
  };
  watchForm(form, rules, () => context);
  const summary = requireElement(".error-summary", HTMLDivElement);
  const success = requireElement(".form__success", HTMLParagraphElement);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.textContent = "";
    const errors = validateForm(form, rules, context);
    renderErrorSummary(summary, errors);
    if (errors.length > 0) {
      return;
    }
    form.reset();
    success.textContent = "Дякуємо! Ваш відгук надіслано.";
  });
}
