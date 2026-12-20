import type { Album, Genre } from "./types/album.js";
import type { FilterState, SortKey } from "./types/filter-state.js";

export function normalize(text: string): string {
  return text.trim().toLocaleLowerCase("uk-UA");
}

export function matchesQuery(item: Album, query: string): boolean {
  const needle = normalize(query);
  if (needle === "") {
    return true;
  }
  return (
    normalize(item.title).includes(needle) ||
    normalize(item.artist).includes(needle)
  );
}

export function filterByQuery(
  items: readonly Album[],
  query: string,
): readonly Album[] {
  return items.filter((item) => matchesQuery(item, query));
}

export function filterByCategory(
  items: readonly Album[],
  category: Genre | "all",
): readonly Album[] {
  if (category === "all") {
    return items;
  } else {
    return items.filter((item) => item.genre === category);
  }
}

const collator = new Intl.Collator("uk-UA");
export type Comparator<T> = (a: T, b: T) => number;

export function compareByTitle(a: Album, b: Album): number {
  return collator.compare(a.title, b.title);
}

export function compareByYearAsc(a: Album, b: Album): number {
  return a.releaseYear - b.releaseYear;
}

export function compareByTracksAsc(a: Album, b: Album): number {
  return a.trackCount - b.trackCount;
}

export function compareByDateDesc(a: Album, b: Album): number {
  return b.addedAt.localeCompare(a.addedAt);
}

const COMPARATORS = {
  "title-asc": compareByTitle,
  "year-asc": compareByYearAsc,
  "year-desc": (a, b) => compareByYearAsc(b, a),
  "tracks-asc": compareByTracksAsc,
  "tracks-desc": (a, b) => compareByTracksAsc(b, a),
  "date-desc": compareByDateDesc,
} satisfies Record<SortKey, Comparator<Album>>;

export function getComparator(sortKey: SortKey): Comparator<Album> {
  return COMPARATORS[sortKey];
}

export function applyFilters(
  items: readonly Album[],
  state: FilterState,
): readonly Album[] {
  return filterByCategory(
    filterByQuery(items, state.query),
    state.genre,
  ).toSorted(getComparator(state.sort));
}

export interface Stats {
  count: number;
  inStock: number;
  average: number | null;
  min: number | null;
  max: number | null;
}

export function calculateStats(items: readonly Album[]): Stats {
  const initial = {
    count: 0,
    total: 0,
    min: Infinity,
    max: -Infinity,
    inStock: 0,
  };
  const acc = items.reduce(
    (result, item) => ({
      count: result.count + 1,
      total: result.total + item.trackCount,
      min: Math.min(result.min, item.releaseYear),
      max: Math.max(result.max, item.releaseYear),
      inStock: result.inStock + (item.inStock ? 1 : 0),
    }),
    initial,
  );

  return {
    count: acc.count,
    average: acc.count === 0 ? null : acc.total / acc.count,
    min: acc.count === 0 ? null : acc.min,
    max: acc.count === 0 ? null : acc.max,
    inStock: acc.inStock,
  };
}

function createEmptyCounts(): Record<Genre, number> {
  return { rock: 0, electronic: 0, "hip-hop": 0, jazz: 0, folk: 0 };
}

export function countByCategory(
  items: readonly Album[],
): Record<Genre, number> {
  return items.reduce((result, item) => {
    result[item.genre] = result[item.genre] + 1;
    return result;
  }, createEmptyCounts());
}

export function findById<T extends { id: string }>(
  items: readonly T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}

export type LookupResult =
  | { status: "found"; item: Album }
  | { status: "not-found"; id: string | null };

export function lookupItem(
  items: readonly Album[],
  id: string | null,
): LookupResult {
  const item = id === null ? undefined : findById(items, id);
  return item === undefined
    ? { status: "not-found", id }
    : { status: "found", item };
}
