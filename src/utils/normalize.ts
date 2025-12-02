export function normalizeText(s: string) {
  return s.normalize('NFKC').trim().toLowerCase();
}
