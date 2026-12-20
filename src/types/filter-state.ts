import type { Genre } from './album.js';

export const SORT_KEYS = [
  'title-asc', 'year-asc', 'year-desc', 'tracks-asc', 'tracks-desc', 'date-desc',
] as const;

export type SortKey = (typeof SORT_KEYS)[number];

export interface FilterState {
  query: string;
  genre: Genre | 'all';
  sort: SortKey;
}

export const DEFAULT_STATE: FilterState = {
  query: '', genre: 'all', sort: 'title-asc',
};
