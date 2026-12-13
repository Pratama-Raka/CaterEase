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
}

try {
  await main();
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
