import { requireElement } from "./dom.js";

export const CARD_ACTIONS = [
  "favorite",
  "toggle-description",
  "play-preview",
] as const;
export type CardAction = (typeof CARD_ACTIONS)[number];

export function isCardAction(value: string | undefined): value is CardAction {
  return CARD_ACTIONS.some((action) => action === value);
}

export function toggleFavorite(button: HTMLButtonElement): void {
  const isPressed = button.getAttribute("aria-pressed") === "true";
  button.setAttribute("aria-pressed", String(!isPressed));
  button.textContent = isPressed ? "У вибране" : "У вибраному";
}

export function toggleDescription(
  button: HTMLButtonElement,
  card: Element,
): void {
  const description = requireElement(".card__text", HTMLParagraphElement, card);
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  description.hidden = isExpanded;
  button.textContent = isExpanded ? "Показати опис" : "Сховати опис";
}

export function togglePreview(
  button: HTMLButtonElement,
  list: HTMLElement,
): void {
  const isPressed = button.getAttribute("aria-pressed") === "true";

  list.querySelectorAll('[data-action="play-preview"]').forEach((other) => {
    other.setAttribute("aria-pressed", "false");
    other.textContent = "Прослухати";
  });
  if (!isPressed) {
    button.setAttribute("aria-pressed", "true");
    button.textContent = "Зупинити";
  }
}

function runAction(
  action: CardAction,
  button: HTMLButtonElement,
  card: Element,
  list: HTMLElement,
): void {
  switch (action) {
    case "favorite":
      toggleFavorite(button);
      break;
    case "toggle-description":
      toggleDescription(button, card);
      break;
    case "play-preview":
      togglePreview(button, list);
      break;
    default: {
      const unreachable: never = action;
      throw new Error(`Невідома дія ${String(unreachable)}`);
    }
  }
}

export function handleCatalogClick(event: MouseEvent, list: HTMLElement): void {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!list.contains(button)) return;

  const card = button.closest(".card");
  const action = button.dataset.action;
  if (card === null || !isCardAction(action)) return;
  runAction(action, button, card, list);
}
