import { albums } from "./data.js";
import { requireElement } from "./dom.js";
import { renderCatalog } from "./catalog.js";
import { handleCatalogClick, updateFavoritesCounter } from "./actions.js";
import { applyFilters, calculateStats, countByCategory } from "./collection.js";
import { renderStats } from "./stats.js";
import { readFilterState, DEFAULT_STATE } from "./filters.js";
import { debounce } from "./debounce.js";
import { pluralize } from "./format.js";

const catalogList = requireElement(".catalog__list");
const cardTemplate = requireElement("#card-template");
const favoritesCounter = requireElement(".site-header__favorites");
const statsPanel = requireElement(".stats");
const filterForm = requireElement(".filters");
const statusMessage = requireElement(".catalog__status");

const ALBUM_FORMS = {
  one: "альбом",
  few: "альбоми",
  many: "альбомів",
  other: "альбому",
};

let state = DEFAULT_STATE;
function update(nextState) {
  state = nextState;
  const visibleAlbums = applyFilters(albums, state);
  renderCatalog(visibleAlbums, catalogList, cardTemplate);
  renderStats(
    calculateStats(visibleAlbums),
    countByCategory(visibleAlbums),
    statsPanel,
  );
  statusMessage.textContent = `Знайдено ${visibleAlbums.length} ${pluralize(visibleAlbums.length, ALBUM_FORMS)}`;
}

update(DEFAULT_STATE);
catalogList.addEventListener("click", (event) => {
  handleCatalogClick(event);
  updateFavoritesCounter(catalogList, favoritesCounter);
});

const handleSearchInput = debounce(() => {
  update(readFilterState(filterForm));
}, 250);

filterForm.addEventListener("input", (event) => {
  if (event.target.name === "query") {
    handleSearchInput();
  }
});

filterForm.addEventListener("change", (event) => {
  if (event.target.name !== "query") {
    update(readFilterState(filterForm));
  }
});

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  update(readFilterState(filterForm));
});

filterForm.addEventListener("reset", (event) => {
  update(DEFAULT_STATE);
});
