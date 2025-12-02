import { prisma } from '../lib/prisma';

export async function createVirtualCart(data: any) {
  // placeholder using prisma
  return { id: 'vc_1', ...data };
}
