import { normalize } from "./collection.js";
import type { ValidationContext, Validator } from "./types/validation.js";
import type { NewAlbum, Track } from "./types/album.js";

export function validateTitleUnique(
  value: string,
  context: ValidationContext,
): string {
  const needle = normalize(value);
  const duplicate = context.items.some(
    (item) => item.id !== context.currentId && normalize(item.title) === needle,
  );
  return duplicate ? "Альбом з такою назвою вже є в каталозі" : "";
}
export function validateNotInFuture(
  value: string,
  context: ValidationContext,
): string {
  return value !== "" && value > context.today
    ? "Дата додавання не може бути в майбутньому"
    : "";
}

export function validateYearNotFuture(
  value: string,
  context: ValidationContext,
): string {
  const currentYear = Number(context.today.slice(0, 4));
  return value !== "" && Number(value) > currentYear
    ? "Рік випуску не може бути пізніше поточного"
    : "";
}

export function validateAddedAfterRelease(
  value: string,
  context: ValidationContext,
): string {
  if (value === "" || context.releaseYear === "") {
    return "";
  }
  const addedYear = Number(value.slice(0, 4));
  return addedYear < Number(context.releaseYear)
    ? `Дата додавання не може бути раніше ${context.releaseYear} року (рік випуску)`
    : "";
}

export function validateSecondsMax(value: string): string {
  if (value === "") {
    return "";
  }
  const seconds = Number(value.split(":")[1]);
  return seconds > 59 ? "Секунд не може бути більше 59" : "";
}

export function validateNotBlank(value: string): string {
  return value !== "" && value.trim() === ""
    ? "Поле не може складатися лише з пробілів"
    : "";
}

export function validateCommentLength(value: string): string {
  if (value === "") {
    return "";
  }
  return value.trim().length < 10
    ? "Коментар має містити щонайменше 10 символів без урахування пробілів на краях"
    : "";
}

export const RULES = {
  title: [validateNotBlank, validateTitleUnique],
  imageAlt: [validateNotBlank],
  releaseYear: [validateYearNotFuture],
  addedAt: [validateNotInFuture, validateAddedAfterRelease],
  totalDuration: [validateSecondsMax],
} satisfies Partial<Record<keyof NewAlbum, readonly Validator[]>>;

export function createTrackRule(tracks: readonly Track[]): Validator {
  return (value) =>
    tracks.some((track) => track.title === value)
      ? ""
      : "Цього треку немає в альбомі";
}
