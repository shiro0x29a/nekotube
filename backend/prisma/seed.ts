import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const categories = [
  { name: 'Funny Cats', nameRu: 'Смешные коты', slug: 'funny-cats', description: 'Hilarious cat moments' },
  { name: 'Cute Kittens', nameRu: 'Милые котята', slug: 'cute-kittens', description: 'Adorable kitten videos' },
  { name: 'Cat Compilations', nameRu: 'Подборки с котами', slug: 'cat-compilations', description: 'Best cat compilations' },
  { name: 'Cats vs Dogs', nameRu: 'Коты против собак', slug: 'cats-vs-dogs', description: 'Epic battles' },
  { name: 'Sleeping Cats', nameRu: 'Спящие коты', slug: 'sleeping-cats', description: 'Peaceful sleeping cats' },
];

const tags = [
  { name: 'Funny', nameRu: 'Смешно', slug: 'funny' },
  { name: 'Cute', nameRu: 'Мило', slug: 'cute' },
  { name: 'Amazing', nameRu: 'Удивительно', slug: 'amazing' },
  { name: 'Derpy', nameRu: 'Нелепо', slug: 'derpy' },
  { name: 'Playful', nameRu: 'Игриво', slug: 'playful' },
  { name: 'Lazy', nameRu: 'Лениво', slug: 'lazy' },
  { name: 'Jumping', nameRu: 'Прыжки', slug: 'jumping' },
  { name: 'Hunting', nameRu: 'Охота', slug: 'hunting' },
];

const videos = [
  {
    title: 'Cat Falls Off Chair',
    titleRu: 'Кот падает со стула',
    description: 'Hilarious moment when a cat falls off a chair while sleeping',
    descriptionRu: 'Смешной момент, когда кот падает со стула во время сна',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/640/360',
    duration: 15,
    categorySlug: 'funny-cats',
    tagSlugs: ['funny', 'derpy'],
  },
  {
    title: 'Kitten First Steps',
    titleRu: 'Первые шаги котенка',
    description: 'Adorable kitten taking its first steps',
    descriptionRu: 'Милый котенок делает свои первые шаги',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/641/360',
    duration: 30,
    categorySlug: 'cute-kittens',
    tagSlugs: ['cute', 'amazing'],
  },
  {
    title: 'Cats Being Jerks Compilation',
    titleRu: 'Подборка: Коты гады',
    description: 'Best compilation of cats being jerks',
    descriptionRu: 'Лучшая подборка с котами гадами',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/642/360',
    duration: 180,
    categorySlug: 'cat-compilations',
    tagSlugs: ['funny', 'amazing'],
  },
  {
    title: 'Cat vs Dog Battle',
    titleRu: 'Битва кота и собаки',
    description: 'Epic battle between cat and dog',
    descriptionRu: 'Эпическая битва между котом и собакой',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/643/360',
    duration: 45,
    categorySlug: 'cats-vs-dogs',
    tagSlugs: ['funny', 'playful'],
  },
  {
    title: 'Sleeping Cat Sounds',
    titleRu: 'Звуки спящего кота',
    description: 'Relaxing sounds of a sleeping cat purring',
    descriptionRu: 'Расслабляющие звуки спящего мурчащего кота',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/644/360',
    duration: 300,
    categorySlug: 'sleeping-cats',
    tagSlugs: ['lazy', 'cute'],
  },
  {
    title: 'Cat Jumps Fail',
    titleRu: 'Провальные прыжки кота',
    description: 'Cats failing at jumping',
    descriptionRu: 'Коты проваливают прыжки',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/645/360',
    duration: 60,
    categorySlug: 'funny-cats',
    tagSlugs: ['funny', 'jumping', 'derpy'],
  },
  {
    title: 'Tiny Kitten Meows',
    titleRu: 'Мяуканье маленького котенка',
    description: 'Super cute tiny kitten meowing',
    descriptionRu: 'Супер милое мяуканье маленького котенка',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/646/360',
    duration: 20,
    categorySlug: 'cute-kittens',
    tagSlugs: ['cute', 'amazing'],
  },
  {
    title: 'Cat Hunting Mouse',
    titleRu: 'Кот охотится на мышь',
    description: 'Cat demonstrating hunting skills',
    descriptionRu: 'Кот демонстрирует охотничьи навыки',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/647/360',
    duration: 90,
    categorySlug: 'cat-compilations',
    tagSlugs: ['hunting', 'amazing'],
  },
  {
    title: 'Lazy Cat All Day',
    titleRu: 'Ленивый кот весь день',
    description: 'Cat being lazy all day long',
    descriptionRu: 'Кот ленится весь день',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/648/360',
    duration: 120,
    categorySlug: 'sleeping-cats',
    tagSlugs: ['lazy', 'funny'],
  },
  {
    title: 'Kitten Playing with Yarn',
    titleRu: 'Котенок играет с пряжей',
    description: 'Adorable kitten playing with yarn ball',
    descriptionRu: 'Милый котенок играет с клубком пряжи',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placekitten.com/649/360',
    duration: 40,
    categorySlug: 'cute-kittens',
    tagSlugs: ['cute', 'playful'],
  },
];

async function seed() {
  console.log('Starting seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@nekotube.com' },
    update: {},
    create: {
      email: 'admin@nekotube.com',
      password: hashedPassword,
      name: 'Admin',
      isAdmin: true,
    },
  });

  console.log('Created admin user');

  // Create categories
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  console.log('Created categories');

  // Create tags
  for (const tag of tags) {
    await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: tag,
    });
  }

  console.log('Created tags');

  // Create videos
  for (const video of videos) {
    const category = await prisma.category.findUnique({
      where: { slug: video.categorySlug },
    });

    const tags = await prisma.tag.findMany({
      where: { slug: { in: video.tagSlugs } },
    });

    const existingVideo = await prisma.video.findFirst({
      where: {
        title: video.title,
      },
    });

    if (existingVideo) {
      await prisma.video.update({
        where: { id: existingVideo.id },
        data: {
          title: video.title,
          description: video.description,
          url: video.url,
          thumbnail: video.thumbnail,
          duration: video.duration,
          categoryId: category!.id,
          tags: { set: tags.map((t) => ({ id: t.id })) },
        },
      });
    } else {
      await prisma.video.create({
        data: {
          title: video.title,
          description: video.description,
          url: video.url,
          thumbnail: video.thumbnail,
          duration: video.duration,
          categoryId: category!.id,
          tags: { connect: tags.map((t) => ({ id: t.id })) },
        },
      });
    }
  }

  console.log('Created videos');
  console.log('Seed completed!');
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
