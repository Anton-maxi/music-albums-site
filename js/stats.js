import { formatAverage } from "./format.js";
export function renderStats(stats, counts, panel) {
    panel.querySelector('[data-stat="count"]').textContent = stats.count;
    panel.querySelector('[data-stat="average"]').textContent =
        stats.average === null ? "–" : formatAverage(stats.average);
    panel.querySelector('[data-stat="oldest"]').textContent =
        stats.min === null ? "–" : stats.min;
    panel.querySelector('[data-stat="newest"]').textContent =
        stats.max === null ? "–" : stats.max;
    panel.querySelector('[data-stat="in-stock"]').textContent = stats.inStock;
    panel.querySelectorAll("[data-genre-count]").forEach((cell) => {
        cell.textContent = counts[cell.dataset.genreCount] ?? 0;
    });
}
//# sourceMappingURL=stats.js.map