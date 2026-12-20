const MESSAGES = {
    badInput: () => "Введіть число",
    valueMissing: (field) => field.dataset.missingMessage ?? 'Заповніть це поле',
    tooShort: (field) => `Введіть щонайменше ${field.minLength} символів`,
    tooLong: (field) => `Введіть не більше ${field.maxLength} символів`,
    rangeUnderflow: (field) => `Значення має бути не менше ${field.min}`,
    rangeOverflow: (field) => `Значення має бути не більше ${field.max}`,
    typeMismatch: (field) => field.type === "email"
        ? "Введіть адресу у форматі name@example.com"
        : "Введіть значення у правильному форматі",
    patternMismatch: (field) => field.dataset.patternMessage,
    stepMismatch: (field) => `Введіть значення з кроком ${field.step}`,
};
export function getNativeMessage(field) {
    const failed = Object.keys(MESSAGES).find((key) => field.validity[key]);
    return failed === undefined ? "" : MESSAGES[failed](field);
}
//# sourceMappingURL=messages.js.map