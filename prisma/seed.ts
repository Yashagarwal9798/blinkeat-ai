import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      { sku: 'SKU1', name: 'Tomato', price: 1.2 },
      { sku: 'SKU2', name: 'Olive Oil', price: 8.5 }
    ],
    skipDuplicates: true
  });
  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
