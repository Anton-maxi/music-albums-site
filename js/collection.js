export function normalize(text) {
  return text.trim().toLocaleLowerCase("uk-UA");
}

export function matchesQuery(item, query) {
  const needle = normalize(query);
  if (needle === "") {
    return true;
  }
  return (
    normalize(item.title).includes(needle) ||
    normalize(item.artist).includes(needle)
  );
}

export function filterByQuery(items, query) {
  return items.filter((item) => matchesQuery(item, query));
}

export function filterByCategory(items, category) {
  if (category === "all") {
    return items;
  } else {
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
  return COMPARATORS[sortKey] ?? compareByTitle;
}

export function applyFilters(items, state) {
  return filterByCategory(filterByQuery(items, state.query), state.genre)
    .toSorted(getComparator(state.sort));
}
