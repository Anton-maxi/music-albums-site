export function readText(data, name) {
    const value = data.get(name);
    return typeof value === "string" ? value : "";
}
export function parseOptionalNumber(value) {
    const text = value.trim();
    if (text === "") {
        return null;
    }
    const result = Number(text);
    return Number.isNaN(result) ? null : result;
}
//# sourceMappingURL=form-values.js.map