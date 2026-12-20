import { pluralize } from "./format.js";
const FAVORITE_FORMS = {
    one: "альбом",
    few: "альбоми",
    many: "альбомів",
    other: "альбому",
};
export function updateFavoritesCounter(list, counter) {
    const count = list.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
    counter.textContent = `У вибраному ${count} ${pluralize(count, FAVORITE_FORMS)}`;
}
export function toggleFavorite(button) {
    const isPressed = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isPressed));
    button.textContent = isPressed ? "У вибране" : "У вибраному";
}
export function toggleDescription(button, card) {
    const description = card.querySelector(".card__text");
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    description.hidden = isExpanded;
    button.textContent = isExpanded ? "Показати опис" : "Сховати опис";
}
export function handleCatalogClick(event) {
    const button = event.target.closest("[data-action]");
    if (button === null || !event.currentTarget.contains(button)) {
        return;
    }
    const card = button.closest(".card");
    if (button.dataset.action === "favorite") {
        toggleFavorite(button);
    }
    else if (button.dataset.action === "toggle-description") {
        toggleDescription(button, card);
    }
}
//# sourceMappingURL=actions.js.map