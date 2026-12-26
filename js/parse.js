import { isGenre } from "./guards.js";
import { ServiceError } from "./errors.js";
function isRecord(value) {
    return typeof value === "object" && value !== null;
}
function isStringOrNull(value) {
    return value === null || typeof value === "string";
}
export function isTrack(value) {
    return (isRecord(value) &&
        typeof value.number === "number" &&
        typeof value.title === "string" &&
        typeof value.duration === "number");
}
export function isReview(value) {
    return (isRecord(value) &&
        typeof value.id === "string" &&
        typeof value.albumId === "string" &&
        typeof value.author === "string" &&
        typeof value.rating === "number" &&
        typeof value.text === "string" &&
        typeof value.date === "string");
}
export function isAlbum(value) {
    return (isRecord(value) &&
        typeof value.id === "string" &&
        typeof value.albumCode === "string" &&
        typeof value.title === "string" &&
        typeof value.artist === "string" &&
        typeof value.totalDuration === "string" &&
        typeof value.addedAt === "string" &&
        typeof value.imageAlt === "string" &&
        typeof value.releaseYear === "number" &&
        typeof value.trackCount === "number" &&
        typeof value.price === "number" &&
        typeof value.inStock === "boolean" &&
        typeof value.isOriginal === "boolean" &&
        isStringOrNull(value.keyTrack) &&
        isStringOrNull(value.label) &&
        isStringOrNull(value.coverFile) &&
        isStringOrNull(value.coverSmall) &&
        isStringOrNull(value.description) &&
        (value.coverWidth === null || typeof value.coverWidth === "number") &&
        typeof value.genre === "string" &&
        isGenre(value.genre) &&
        Array.isArray(value.tracks) &&
        value.tracks.every(isTrack));
}
export function parseList(json, isItem) {
    const data = JSON.parse(json);
    if (!Array.isArray(data))
        return [];
    const values = data;
    return values.filter(isItem);
}
export function parseOne(json, isItem) {
    const data = JSON.parse(json);
    if (!isItem(data))
        throw new ServiceError("Некоректна відповідь сервісу");
    else
        return data;
}
//# sourceMappingURL=parse.js.map