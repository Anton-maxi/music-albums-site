import { GENRES } from "./types/album.js";
import { SORT_KEYS } from "./types/filter-state.js";
export function isGenre(value) {
    return GENRES.some((genre) => genre === value);
}
export function isGenreFilter(value) {
    return value === "all" || isGenre(value);
}
export function isSortKey(value) {
    return SORT_KEYS.some((key) => key === value);
}
//# sourceMappingURL=guards.js.map