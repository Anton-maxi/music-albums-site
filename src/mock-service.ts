import { delay } from "./delay.js";
import { NotFoundError, ServiceError } from "./errors.js";
import type { AlbumService } from "./album-service.js";
import { filterByCategory, filterByQuery, findById } from "./collection.js";
import { albums } from "./data.js";
import { isAlbum, parseList, parseOne, isReview } from "./parse.js";
import { reviews } from "./reviews-data.js";

export interface MockOptions {
  minDelayMs: number;
  maxDelayMs: number;
  failureRate: number; // 0 – ніколи, 1 – завжди
  random: () => number; // Math.random або передбачуване джерело
}
export const DEFAULT_MOCK_OPTIONS: MockOptions = {
  minDelayMs: 300,
  maxDelayMs: 1200,
  failureRate: 0,
  random: Math.random,
};
function pickDelay(options: MockOptions): number {
  return (
    (options.maxDelayMs - options.minDelayMs) * options.random() +
    options.minDelayMs
  );
}

async function respond(
  body: unknown,
  options: MockOptions,
  signal?: AbortSignal,
): Promise<string> {
  await delay(pickDelay(options), signal);
  if (options.random() < options.failureRate) {
    throw new ServiceError("Сервіс тимчасово недоступний");
  }
  return JSON.stringify(body);
}

export function createMockService(
  options: MockOptions = DEFAULT_MOCK_OPTIONS,
): AlbumService {
  return {
    async getItems(signal) {
      return parseList(await respond(albums, options, signal), isAlbum);
    },
    async getItemsByGenre(genre, signal) {
      return parseList(
        await respond(filterByCategory(albums, genre), options, signal),
        isAlbum,
      );
    },
    async searchItems(query, signal) {
      return parseList(
        await respond(filterByQuery(albums, query), options, signal),
        isAlbum,
      );
    },
    async getItemsByArtist(artist, signal) {
      return parseList(
        await respond(
          albums.filter((item) => item.artist === artist),
          options,
          signal,
        ),
        isAlbum,
      );
    },
    async getReviews(itemId, signal) {
      return parseList(
        await respond(
          reviews.filter((reviews) => reviews.albumId === itemId),
          options,
          signal,
        ),
        isReview,
      );
    },
    async getItem(id, signal) {
      const item = findById(albums, id);
      const json = await respond(item ?? null, options, signal);
      if (item === undefined) {
        throw new NotFoundError(id);
      }
      return parseOne(json, isAlbum);
    },
  };
}
