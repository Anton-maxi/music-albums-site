export function requireElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        throw new Error(`Не знайдено обов'язковий елемент:"${selector}"`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map