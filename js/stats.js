import { formatAverage } from "./format.js";
import { requireElement } from "./dom.js";
import { isGenre } from "./guards.js";
export function renderStats(stats, counts, panel) {
    requireElement('[data-stat="count"]', HTMLElement, panel).textContent =
        String(stats.count);
    requireElement('[data-stat="average"]', HTMLElement, panel).textContent =
        stats.average === null ? "–" : formatAverage(stats.average);
    requireElement('[data-stat="oldest"]', HTMLElement, panel).textContent =
        stats.min === null ? "–" : String(stats.min);
    requireElement('[data-stat="newest"]', HTMLElement, panel).textContent =
        stats.max === null ? "–" : String(stats.max);
    requireElement('[data-stat="in-stock"]', HTMLElement, panel).textContent =
        String(stats.inStock);
    panel.querySelectorAll("[data-genre-count]").forEach((cell) => {
        if (!(cell instanceof HTMLElement))
            return;
        const genre = cell.dataset.genreCount;
        if (!isGenre(genre)) {
            return;
        }
        cell.textContent = String(counts[genre]);
    });
}
//# sourceMappingURL=stats.js.map