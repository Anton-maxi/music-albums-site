function normalizeText(value) {
    return value.trim().replace(/\s+/g, " ");
}
function textOrNull(value) {
    const text = normalizeText(value);
    return text === "" ? null : text;
}
function numberOrNull(value) {
    return value === "" ? null : Number(value);
}
export function formDataToItem(formData, id) {
    const cover = formData.get("coverFile");
    return {
        id: id,
        title: normalizeText(formData.get("title")),
        artist: normalizeText(formData.get("artist")),
        imageAlt: normalizeText(formData.get("imageAlt")),
        albumCode: formData.get("albumCode").trim(),
        totalDuration: formData.get("totalDuration").trim(),
        genre: formData.get("genre").trim(),
        keyTrack: textOrNull(formData.get("keyTrack")),
        label: textOrNull(formData.get("label")),
        description: textOrNull(formData.get("description")),
        addedAt: textOrNull(formData.get("addedAt")),
        releaseYear: numberOrNull(formData.get("releaseYear")),
        trackCount: numberOrNull(formData.get("trackCount")),
        price: numberOrNull(formData.get("price")),
        isOriginal: formData.has("isOriginal"),
        inStock: formData.has("inStock"),
        coverFile: cover.name !== "" ? `images/${cover.name}` : null,
        coverSmall: cover.name !== "" ? `images/${cover.name}` : null,
        coverWidth: null,
    };
}
export function fillForm(form, item) {
    for (const name of Object.keys(item)) {
        const field = form.elements[name];
        if (field === undefined) {
            continue;
        }
        if (field.type === "file") {
            continue;
        }
        if (field.type === "checkbox") {
            field.checked = item[name];
            continue;
        }
        field.value = item[name] ?? "";
    }
}
//# sourceMappingURL=form-data.js.map