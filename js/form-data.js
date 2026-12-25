import { readText, parseOptionalNumber } from "./form-values.js";
import { isGenre } from "./guards.js";
import { isFormField } from "./form-fields.js";
function normalizeText(value) {
    return value.trim().replace(/\s+/g, " ");
}
function textOrNull(value) {
    const text = normalizeText(value);
    return text === "" ? null : text;
}
function readCover(data) {
    const file = data.get("coverFile");
    return file instanceof File && file.name !== ""
        ? `images/${file.name}`
        : null;
}
export function formDataToItem(data) {
    const genre = readText(data, "genre");
    if (!isGenre(genre)) {
        return { ok: false, field: "genre" };
    }
    const releaseYear = parseOptionalNumber(readText(data, "releaseYear"));
    if (releaseYear === null) {
        return { ok: false, field: "releaseYear" };
    }
    const trackCount = parseOptionalNumber(readText(data, "trackCount"));
    if (trackCount === null) {
        return { ok: false, field: "trackCount" };
    }
    const price = parseOptionalNumber(readText(data, "price"));
    if (price === null) {
        return { ok: false, field: "price" };
    }
    const addedAt = readText(data, "addedAt");
    if (addedAt === "") {
        return { ok: false, field: "addedAt" };
    }
    return {
        ok: true,
        item: {
            title: normalizeText(readText(data, "title")),
            artist: normalizeText(readText(data, "artist")),
            imageAlt: normalizeText(readText(data, "imageAlt")),
            albumCode: readText(data, "albumCode").trim(),
            totalDuration: readText(data, "totalDuration").trim(),
            keyTrack: textOrNull(readText(data, "keyTrack")),
            label: textOrNull(readText(data, "label")),
            description: textOrNull(readText(data, "description")),
            genre,
            releaseYear,
            trackCount,
            price,
            addedAt,
            isOriginal: data.has("isOriginal"),
            inStock: data.has("inStock"),
            coverFile: readCover(data),
            coverSmall: null,
            coverWidth: null,
            tracks: [],
        },
    };
}
export function fillForm(form, item) {
    const values = Object.entries(item);
    for (const [name, value] of values) {
        const field = form.elements.namedItem(name);
        if (!(field instanceof Element) || !isFormField(field))
            continue;
        if (field.type === "file") {
            continue;
        }
        if (field instanceof HTMLInputElement && field.type === "checkbox") {
            field.checked = value === true;
            continue;
        }
        if (value === null) {
            field.value = "";
        }
        else {
            field.value = String(value);
        }
    }
}
//# sourceMappingURL=form-data.js.map