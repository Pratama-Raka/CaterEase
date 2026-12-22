import { readFile } from 'node:fs/promises';
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const raw = await readFile(
    new URL('../../fe/src/data/menu-katering.json', import.meta.url),
    'utf8',
  );
  const week = JSON.parse(raw);

  let created = 0;

  for (const day of week) {
    for (const meal of day.meals) {
      for (const item of meal.items) {
        const existing = await prisma.menuItem.findFirst({
          where: { day: day.day, mealTime: meal.mealTime, name: item.name },
        });

        if (existing) continue;

        await prisma.menuItem.create({
          data: {
            day: day.day,
            mealTime: meal.mealTime,
            name: item.name,
            image: item.image,
          },
        });
        created += 1;
      }
    }
  }

  console.log(`Seed selesai: ${created} menu ditambahkan.`);

  const paketRaw = await readFile(
    new URL('../../fe/src/data/paket-katering.json', import.meta.url),
    'utf8',
  );
  const pakets = JSON.parse(paketRaw);

  let createdPaket = 0;

  for (const paket of pakets) {
    const existing = await prisma.paketCatering.findFirst({
      where: { name: paket.name },
    });

    if (existing) continue;

    await prisma.paketCatering.create({
      data: {
        name: paket.name,
        description: paket.description,
        price: Number(String(paket.price).replace(/\D/g, '')),
        portions: Number(String(paket.portions).replace(/\D/g, '')),
        features: paket.features,
      },
    });
    createdPaket += 1;
  }

  console.log(`Seed paket selesai: ${createdPaket} paket ditambahkan.`);
}

try {
  await main();
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
