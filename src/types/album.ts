export const GENRES = ['rock', 'electronic', 'hip-hop', 'jazz', 'folk'] as const;

export type Genre = (typeof GENRES)[number];
// 'rock' | 'electronic' | 'hip-hop' | 'jazz' | 'folk'

export interface Track {
  number: number;
  title: string;
  duration: number; // секунди
}

export interface Album {
  readonly id: string;
  albumCode: string;
  title: string;
  artist: string;
  genre: Genre;
  releaseYear: number;
  trackCount: number;
  totalDuration: string; // хвилини:секунди
  keyTrack: string | null;
  label: string | null; // null – лейбл невідомий
  addedAt: string; // РРРР-ММ-ДД
  price: number;
  inStock: boolean;
  isOriginal: boolean;
  coverFile: string | null; // null – обкладинку не додано
  coverSmall: string | null;
  coverWidth: number | null;
  imageAlt: string;
  description: string | null;
  tracks: readonly Track[];
}

export type NewAlbum = Omit<Album, 'id'>;
