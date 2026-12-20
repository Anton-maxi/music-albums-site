const averageFormatter = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 1 });
export function formatAverage(value) {
    return averageFormatter.format(value);
}
const currencyFormatter = new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
});
const dateFormatter = new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "long",
    timeZone: "UTC",
});
export function formatPrice(value) {
    return currencyFormatter.format(value);
}
export function formatDate(isoDate) {
    return dateFormatter.format(new Date(isoDate));
}
const pluralRules = new Intl.PluralRules("uk-UA");
export function pluralize(count, forms) {
    return forms[pluralRules.select(count)];
}
export function buildDetailsUrl(id) {
    const url = new URL("details.html", window.location.href);
    url.searchParams.set("id", id);
    return url.href;
}
export function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${minutes}:${rest.toString().padStart(2, '0')}`;
}
export function formatDurationIso(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `PT${minutes}M${rest}S`;
}
//# sourceMappingURL=format.js.map