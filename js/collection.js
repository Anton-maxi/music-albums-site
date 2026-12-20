export function normalize(text) {
    return text.trim().toLocaleLowerCase("uk-UA");
}
export function matchesQuery(item, query) {
    const needle = normalize(query);
    if (needle === "") {
        return true;
    }
    return (normalize(item.title).includes(needle) ||
        normalize(item.artist).includes(needle));
}
export function filterByQuery(items, query) {
    return items.filter((item) => matchesQuery(item, query));
}
export function filterByCategory(items, category) {
    if (category === "all") {
        return items;
    }
    else {
        return items.filter((item) => item.genre === category);
    }
}
const collator = new Intl.Collator("uk-UA");
export function compareByTitle(a, b) {
    return collator.compare(a.title, b.title);
}
export function compareByYearAsc(a, b) {
    return a.releaseYear - b.releaseYear;
}
export function compareByTracksAsc(a, b) {
    return a.trackCount - b.trackCount;
}
export function compareByDateDesc(a, b) {
    return b.addedAt.localeCompare(a.addedAt);
}
const COMPARATORS = {
    "title-asc": compareByTitle,
    "year-asc": compareByYearAsc,
    "year-desc": (a, b) => compareByYearAsc(b, a),
    "tracks-asc": compareByTracksAsc,
    "tracks-desc": (a, b) => compareByTracksAsc(b, a),
    "date-desc": compareByDateDesc,
};
export function getComparator(sortKey) {
    return COMPARATORS[sortKey];
}
export function applyFilters(items, state) {
    return filterByCategory(filterByQuery(items, state.query), state.genre).toSorted(getComparator(state.sort));
}
export function calculateStats(items) {
    const initial = {
        count: 0,
        total: 0,
        min: Infinity,
        max: -Infinity,
        inStock: 0,
    };
    const acc = items.reduce((result, item) => ({
        count: result.count + 1,
        total: result.total + item.trackCount,
        min: Math.min(result.min, item.releaseYear),
        max: Math.max(result.max, item.releaseYear),
        inStock: result.inStock + (item.inStock ? 1 : 0),
    }), initial);
    return {
        count: acc.count,
        average: acc.count === 0 ? null : acc.total / acc.count,
        min: acc.count === 0 ? null : acc.min,
        max: acc.count === 0 ? null : acc.max,
        inStock: acc.inStock,
    };
}
function createEmptyCounts() {
    return { rock: 0, electronic: 0, "hip-hop": 0, jazz: 0, folk: 0 };
}
export function countByCategory(items) {
    return items.reduce((result, item) => {
        result[item.genre] = result[item.genre] + 1;
        return result;
    }, createEmptyCounts());
}
export function findById(items, id) {
    return items.find((item) => item.id === id);
}
export function lookupItem(items, id) {
    const item = id === null ? undefined : findById(items, id);
    return item === undefined
        ? { status: "not-found", id }
        : { status: "found", item };
}
//# sourceMappingURL=collection.js.map