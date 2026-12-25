import type { Album, Genre } from "./types/album.js";
import type { Review } from "./types/review.js";

export interface AlbumService {
  getItems(signal?: AbortSignal): Promise<readonly Album[]>;
  getItem(id: string, signal?: AbortSignal): Promise<Album>;
  getItemsByGenre(
    genre: Genre,
    signal?: AbortSignal,
  ): Promise<readonly Album[]>;
  searchItems(query: string, signal?: AbortSignal): Promise<readonly Album[]>;
  getReviews(itemId: string, signal?: AbortSignal): Promise<readonly Review[]>;
  getItemsByArtist(
    artist: string,
    signal?: AbortSignal,
  ): Promise<readonly Album[]>;
}
