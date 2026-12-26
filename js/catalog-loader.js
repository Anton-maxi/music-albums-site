import { calculateStats, countByCategory, filterByCategory, getComparator, } from "./collection.js";
import { renderCatalog } from "./catalog.js";
import { toggleFavorite } from "./actions.js";
import { renderStats } from "./stats.js";
import { pluralize } from "./format.js";
import { isAbortError } from "./errors.js";
import { withTimeout } from "./latest-request.js";
export const ALBUM_FORMS = {
    one: "альбом",
    few: "альбоми",
    many: "альбомів",
    other: "альбому",
};
function showLoading(view) {
    view.status.textContent = "Завантаження…";
    view.list.setAttribute("aria-busy", "true");
}
function showError(view) {
    view.list.replaceChildren();
    view.list.removeAttribute("aria-busy");
    view.status.textContent =
        "Не вдалося завантажити каталог. Оновіть сторінку або спробуйте пізніше.";
}
function showItems(view, state, items) {
    const visibleAlbums = filterByCategory(items, state.genre).toSorted(getComparator(state.sort));
    renderCatalog(visibleAlbums, view.list, view.template, state);
    view.favoriteIds.forEach((id) => {
        const favoriteButton = view.list.querySelector(`[data-id="${id}"] [data-action="favorite"]`);
        if (favoriteButton instanceof HTMLButtonElement) {
            toggleFavorite(favoriteButton);
        }
    });
    renderStats(calculateStats(visibleAlbums), countByCategory(visibleAlbums), view.stats);
    view.status.textContent = `Знайдено ${visibleAlbums.length} ${pluralize(visibleAlbums.length, ALBUM_FORMS)}`;
    view.list.removeAttribute("aria-busy");
}
export async function loadCatalog(service, view, state, signal) {
    showLoading(view);
    try {
        const items = await service.searchItems(state.query, withTimeout(signal, 5000));
        showItems(view, state, items);
    }
    catch (error) {
        if (isAbortError(error) && signal.aborted) {
            return;
        }
        showError(view);
        console.error(error);
    }
}
//# sourceMappingURL=catalog-loader.js.map