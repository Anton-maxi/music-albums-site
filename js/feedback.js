import { albums } from "./data.js";
import { validateCommentLength } from "./validators.js";
import { checkField, validateForm, renderErrorSummary, } from "./form-validation.js";
import { requireElement } from "./dom.js";
const form = document.querySelector("#review-form");
const id = new URLSearchParams(window.location.search).get("id");
const album = albums.find((album) => album.id === id);
if (form !== null && album !== undefined) {
    startFeedback(form, album);
}
function startFeedback(form, album) {
    form.noValidate = true;
    const trackSelect = form.elements.favoriteTrack;
    for (const track of album.tracks) {
        const option = document.createElement("option");
        option.value = track.title;
        option.textContent = track.title;
        trackSelect.append(option);
    }
    const rules = new Map([["comment", [validateCommentLength]]]);
    form.addEventListener("focusout", (event) => {
        const field = event.target;
        if (field.name === "") {
            return;
        }
        else {
            checkField(field, rules, {});
        }
    });
    form.addEventListener("input", (event) => {
        const field = event.target;
        if (field.getAttribute("aria-invalid") === "true") {
            checkField(field, rules, {});
        }
    });
    form.addEventListener("change", (event) => {
        const field = event.target;
        if (field.matches('select, [type="checkbox"], [type="radio"]')) {
            checkField(field, rules, {});
        }
    });
    const summary = requireElement(".error-summary", HTMLDivElement);
    const success = requireElement(".form__success", HTMLParagraphElement);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        success.textContent = "";
        const errors = validateForm(form, rules, {});
        renderErrorSummary(summary, errors);
        if (errors.length > 0) {
            return;
        }
        form.reset();
        success.textContent = "Дякуємо! Ваш відгук надіслано.";
    });
}
//# sourceMappingURL=feedback.js.map