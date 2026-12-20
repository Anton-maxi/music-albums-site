import type { Album } from './album.js';

export interface ValidationContext {
  items: readonly Album[];
  currentId: string | null;
  today: string; // РРРР-ММ-ДД
  releaseYear: string; // значення поля року випуску для правила залежності
}

export type Validator = (value: string, context: ValidationContext) => string;
