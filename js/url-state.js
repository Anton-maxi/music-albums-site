import { DEFAULT_STATE } from "./filters.js";
export function writeStateToUrl(state) {
    const url = new URL(window.location.href);
    if (state.genre === DEFAULT_STATE.genre) {
        url.searchParams.delete("genre");
    }
    else {
        url.searchParams.set("genre", state.genre);
    }
    if (state.sort === DEFAULT_STATE.sort) {
        url.searchParams.delete("sort");
    }
    else {
        url.searchParams.set("sort", state.sort);
    }
    if (state.query.trim() === DEFAULT_STATE.query) {
        url.searchParams.delete("query");
    }
    else {
        url.searchParams.set("query", state.query.trim());
    }
    history.replaceState(null, "", url);
}
const ALLOWED_GENRES = ["all", "rock", "electronic", "hip-hop", "jazz", "folk"];
const ALLOWED_SORTS = [
    "title-asc",
    "year-asc",
    "year-desc",
    "tracks-asc",
    "tracks-desc",
    "date-desc",
];
export function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const genre = ALLOWED_GENRES.includes(params.get("genre"))
        ? params.get("genre")
        : DEFAULT_STATE.genre;
    const sort = ALLOWED_SORTS.includes(params.get("sort"))
        ? params.get("sort")
        : DEFAULT_STATE.sort;
    const query = params.get("query") ?? DEFAULT_STATE.query;
    return { genre: genre, sort: sort, query: query };
}
//# sourceMappingURL=url-state.js.map