import type { AlbumService } from "./album-service.js";
import type { Album } from "./types/album.js";
import type { Review } from "./types/review.js";

export interface DetailsData {
  item: Album;
  reviews: readonly Review[] | null;
  related: readonly Album[];
}

export async function loadDetails(
  service: AlbumService,
  id: string,
  signal?: AbortSignal,
): Promise<DetailsData> {
  const [itemResult, reviewsResult] = await Promise.allSettled([
    service.getItem(id, signal),
    service.getReviews(id, signal),
  ]);
  if (itemResult.status === "rejected") {
    throw itemResult.reason;
  }
  const item = itemResult.value;
  const sameArtist = await service.getItemsByArtist(item.artist, signal);
  return {
    item,
    reviews: reviewsResult.status === "fulfilled" ? reviewsResult.value : null,
    related: sameArtist.filter((other) => other.id !== item.id),
  };
}
