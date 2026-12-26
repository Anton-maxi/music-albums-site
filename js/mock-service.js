import { delay } from "./delay.js";
import { NotFoundError, ServiceError } from "./errors.js";
import { filterByCategory, filterByQuery, findById } from "./collection.js";
import { albums } from "./data.js";
import { isAlbum, parseList, parseOne, isReview } from "./parse.js";
import { reviews } from "./reviews-data.js";
import { parseOptionalNumber } from "./form-values.js";
export const DEFAULT_MOCK_OPTIONS = {
    minDelayMs: 300,
    maxDelayMs: 1200,
    failureRate: 0,
    random: Math.random,
};
function pickDelay(options) {
    return ((options.maxDelayMs - options.minDelayMs) * options.random() +
        options.minDelayMs);
}
async function respond(body, options, signal) {
    await delay(pickDelay(options), signal);
    if (options.random() < options.failureRate) {
        throw new ServiceError("Сервіс тимчасово недоступний");
    }
    return JSON.stringify(body);
}
export function createMockService(options = DEFAULT_MOCK_OPTIONS) {
    return {
        async getItems(signal) {
            return parseList(await respond(albums, options, signal), isAlbum);
        },
        async getItemsByGenre(genre, signal) {
            return parseList(await respond(filterByCategory(albums, genre), options, signal), isAlbum);
        },
        async searchItems(query, signal) {
            return parseList(await respond(filterByQuery(albums, query), options, signal), isAlbum);
        },
        async getItemsByArtist(artist, signal) {
            return parseList(await respond(albums.filter((item) => item.artist === artist), options, signal), isAlbum);
        },
        async getReviews(itemId, signal) {
            return parseList(await respond(reviews.filter((reviews) => reviews.albumId === itemId), options, signal), isReview);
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
function readNumber(params, name, max) {
    const value = parseOptionalNumber(params.get(name) ?? "");
    if (value === null || value < 0 || value > max)
        return null;
    return value;
}
export function readMockOptions(search) {
    const params = new URLSearchParams(search);
    const delayMs = readNumber(params, "delay", 60000);
    return {
        minDelayMs: delayMs ??
            readNumber(params, "minDelay", 60000) ??
            DEFAULT_MOCK_OPTIONS.minDelayMs,
        maxDelayMs: delayMs ??
            readNumber(params, "maxDelay", 60000) ??
            DEFAULT_MOCK_OPTIONS.maxDelayMs,
        failureRate: readNumber(params, "failureRate", 1) ?? DEFAULT_MOCK_OPTIONS.failureRate,
        random: DEFAULT_MOCK_OPTIONS.random,
    };
}
//# sourceMappingURL=mock-service.js.map