export function readText(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export function parseOptionalNumber(value: string): number | null {
  const text = value.trim();
  if (text === "") {
    return null;
  }
  const result = Number(text);
  return Number.isNaN(result) ? null : result;
}
