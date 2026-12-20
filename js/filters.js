export const DEFAULT_STATE = { query: "", genre: "all", sort: "title-asc" };
export function readFilterState(form) {
    const data = new FormData(form);
    return {
        query: String(data.get("query") ?? DEFAULT_STATE.query),
        genre: String(data.get("genre") ?? DEFAULT_STATE.genre),
        sort: String(data.get("sort") ?? DEFAULT_STATE.sort),
    };
}
export function applyStateToForm(form, state) {
    form.elements.query.value = state.query.trim();
    form.elements.sort.value = state.sort;
    form.elements.genre.value = state.genre;
}
//# sourceMappingURL=filters.js.map