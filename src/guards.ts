import { GENRES } from "./types/album.js";
import type { Genre } from "./types/album.js";
import { SORT_KEYS } from "./types/filter-state.js";
import type { SortKey } from "./types/filter-state.js";

export function isGenre(value: string | null | undefined): value is Genre {
  return GENRES.some((genre) => genre === value);
}

export function isGenreFilter(value: string | null): value is Genre | "all" {
  return value === "all" || isGenre(value);
}

export function isSortKey(value: string | null): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}
