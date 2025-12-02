import { retrieveDish } from './tools/retrieveDish';

export async function chatAgent(message: string, context: any) {
  // placeholder orchestration
  const docs = await retrieveDish(message).catch(() => []);
  return { reply: 'placeholder reply', docs };
}
