import { createCard } from "./card.js";
import { genreLabel } from "./format.js";
import type { Album } from "./types/album.js";
import type { FilterState } from "./types/filter-state.js";

export function createEmptyState(state: FilterState): HTMLLIElement {
  const message = document.createElement("p");
  const emptyState = document.createElement("li");
  emptyState.className = "catalog__empty";
  const query = state.query.trim();
  if (state.genre === "all") {
    message.textContent = `За запитом «${query}» нічого не знайдено`;
  } else {
    const label = genreLabel(state.genre);
    if (query === "") {
      message.textContent = `У жанрі «${label}» нічого не знайдено`;
    } else {
      message.textContent = `За запитом «${query}» у жанрі «${label}» нічого не знайдено`;
    }
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "button button--secondary";
  button.dataset.action = "reset-filters";
  button.textContent = "Скинути фільтри";
  emptyState.append(message, button);
  return emptyState;
}

export function renderCatalog(
  items: readonly Album[],
  list: HTMLUListElement,
  template: HTMLTemplateElement,
  state: FilterState,
): number {
  if (items.length === 0) {
    if (state.query.trim() === "" && state.genre === "all") {
      list.replaceChildren(createNoDataState());
    } else {
      list.replaceChildren(createEmptyState(state));
    }
    return 0;
  } else {
    const cards = items.map((item) => createCard(item, template, state.query));
    list.replaceChildren(...cards);
    return items.length;
  }
}

export function createNoDataState(): HTMLLIElement {
  const noDataState = document.createElement("li");
  noDataState.className = "catalog__empty";
  noDataState.textContent = "У каталозі поки немає альбомів";
  return noDataState;
}
