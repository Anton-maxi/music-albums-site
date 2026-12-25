import { DEFAULT_STATE } from "./types/filter-state.js";
import { readText } from "./form-values.js";
import { isGenreFilter, isSortKey } from "./guards.js";
import { requireElement } from "./dom.js";
import type { FilterState } from "./types/filter-state.js";

export function readFilterState(data: FormData): FilterState {
  const genre = readText(data, "genre");
  const sort = readText(data, "sort");
  return {
    query: readText(data, "query"),
    genre: isGenreFilter(genre) ? genre : DEFAULT_STATE.genre,
    sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
  };
}

export function applyStateToForm(
  form: HTMLFormElement,
  state: FilterState,
): void {
  requireElement('[name="query"]', HTMLInputElement, form).value =
    state.query.trim();
  requireElement('[name="sort"]', HTMLSelectElement, form).value =
    state.sort.trim();

  const genre = form.elements.namedItem("genre");
  if (genre instanceof RadioNodeList) {
    genre.value = state.genre;
  }
}
