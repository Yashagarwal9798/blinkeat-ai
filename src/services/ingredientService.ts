export function normalizeIngredients(text: string) {
  return text.split('\n').map((l) => l.trim()).filter(Boolean);
}
