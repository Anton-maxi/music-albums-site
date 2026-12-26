import { requireElement } from "./dom.js";
import { handleCatalogClick } from "./actions.js";
import { readFilterState, applyStateToForm } from "./filters.js";
import { debounce } from "./debounce.js";
import { pluralize } from "./format.js";
import { writeStateToUrl, readStateFromUrl } from "./url-state.js";
import { DEFAULT_STATE } from "./types/filter-state.js";
import { createMockService, readMockOptions } from "./mock-service.js";
import { ALBUM_FORMS, loadCatalog, } from "./catalog-loader.js";
import { createLatestRequest } from "./latest-request.js";
const catalogList = requireElement(".catalog__list", HTMLUListElement);
const cardTemplate = requireElement("#card-template", HTMLTemplateElement);
const favoritesCounter = requireElement(".site-header__favorites", HTMLParagraphElement);
const statsPanel = requireElement(".stats", HTMLElement);
const filterForm = requireElement(".filters", HTMLFormElement);
const statusMessage = requireElement(".catalog__status", HTMLParagraphElement);
const favoriteIds = new Set();
const service = createMockService(readMockOptions(window.location.search));
const view = {
    list: catalogList,
    template: cardTemplate,
    status: statusMessage,
    stats: statsPanel,
    favoriteIds,
};
const nextSignal = createLatestRequest();
function update(state) {
    writeStateToUrl(state);
    void loadCatalog(service, view, state, nextSignal());
}
const initialState = readStateFromUrl();
applyStateToForm(filterForm, initialState);
update(initialState);
catalogList.addEventListener("click", (event) => {
    handleCatalogClick(event, catalogList);
    if (!(event.target instanceof Element))
        return;
    const favoriteButton = event.target.closest('[data-action="favorite"]');
    if (favoriteButton !== null) {
        const card = favoriteButton.closest(".card");
        if (!(card instanceof HTMLElement))
            return;
        const albumId = card.dataset.id;
        if (albumId === undefined)
            return;
        if (favoriteIds.has(albumId)) {
            favoriteIds.delete(albumId);
        }
        else {
            favoriteIds.add(albumId);
        }
        renderFavoritesCounter();
    }
    if (event.target.closest('[data-action="reset-filters"]') !== null) {
        filterForm.reset();
    }
});
const handleSearchInput = debounce(() => {
    update(readFilterState(new FormData(filterForm)));
}, 250);
filterForm.addEventListener("input", (event) => {
    if (event.target instanceof HTMLInputElement &&
        event.target.name === "query") {
        handleSearchInput();
    }
});
filterForm.addEventListener("change", (event) => {
    if (event.target instanceof HTMLInputElement &&
        event.target.name === "query") {
        return;
    }
    update(readFilterState(new FormData(filterForm)));
});
filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    update(readFilterState(new FormData(filterForm)));
});
filterForm.addEventListener("reset", () => {
    update(DEFAULT_STATE);
});
function renderFavoritesCounter() {
    favoritesCounter.textContent = `У вибраному ${favoriteIds.size} ${pluralize(favoriteIds.size, ALBUM_FORMS)}`;
}
//# sourceMappingURL=main.js.map