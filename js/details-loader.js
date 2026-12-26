export async function loadDetails(service, id, signal) {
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
//# sourceMappingURL=details-loader.js.map