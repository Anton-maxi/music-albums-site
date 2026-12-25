export function getNativeMessage(field) {
    const validity = field.validity;
    if (validity.badInput)
        return "Введіть число";
    if (validity.valueMissing) {
        return field.dataset.missingMessage ?? "Заповніть це поле";
    }
    if (!(field instanceof HTMLSelectElement)) {
        if (validity.tooShort) {
            return `Введіть щонайменше ${field.minLength} символів`;
        }
        if (validity.tooLong) {
            return `Введіть не більше ${field.maxLength} символів`;
        }
    }
    if (field instanceof HTMLInputElement) {
        if (validity.rangeUnderflow) {
            return `Значення має бути не менше ${field.min}`;
        }
        if (validity.rangeOverflow) {
            return `Значення має бути не більше ${field.max}`;
        }
        if (validity.typeMismatch) {
            return field.type === "email"
                ? "Введіть адресу у форматі name@example.com"
                : "Введіть значення у правильному форматі";
        }
        if (validity.patternMismatch) {
            return (field.dataset.patternMessage ?? "Введіть значення у правильному форматі");
        }
        if (validity.stepMismatch) {
            return `Введіть значення з кроком ${field.step}`;
        }
    }
    return "";
}
//# sourceMappingURL=messages.js.map