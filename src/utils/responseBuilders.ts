export function buildChatResponse(text: string) {
  return { text, ts: Date.now() };
}
