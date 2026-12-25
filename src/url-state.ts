import { DEFAULT_STATE } from "./types/filter-state.js";
import type { FilterState } from "./types/filter-state.js";
import { isGenreFilter, isSortKey } from "./guards.js";

export function writeStateToUrl(state: FilterState): void {
  const url = new URL(window.location.href);
  if (state.genre === DEFAULT_STATE.genre) {
    url.searchParams.delete("genre");
  } else {
    url.searchParams.set("genre", state.genre);
  }
  if (state.sort === DEFAULT_STATE.sort) {
    url.searchParams.delete("sort");
  } else {
    url.searchParams.set("sort", state.sort);
  }
  if (state.query.trim() === DEFAULT_STATE.query) {
    url.searchParams.delete("query");
  } else {
    url.searchParams.set("query", state.query.trim());
  }

  history.replaceState(null, "", url);
}

export function readStateFromUrl(): FilterState {
  const params = new URLSearchParams(window.location.search);
  const genre = params.get("genre");
  const sort = params.get("sort");
  return {
    query: params.get("query") ?? DEFAULT_STATE.query,
    genre: isGenreFilter(genre) ? genre : DEFAULT_STATE.genre,
    sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
  };
}

export function readItemId(search: string): string | null {
  return new URLSearchParams(search).get("id");
}
