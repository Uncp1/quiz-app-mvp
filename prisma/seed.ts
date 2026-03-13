import { PrismaClient } from '@/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  await prisma.quiz.deleteMany();

  await prisma.quiz.create({
    data: {
      title: 'Основы HTML',
      description: 'Проверь свои знания базовых тегов и структуры HTML',
      questions: {
        create: [
          {
            text: 'Какой тег используется для создания гиперссылки?',
            order: 1,
            answers: {
              create: [
                { text: '<link>', isCorrect: false },
                { text: '<a>', isCorrect: true },
                { text: '<href>', isCorrect: false },
                { text: '<url>', isCorrect: false },
              ],
            },
          },
          {
            text: 'Какой элемент является корневым в HTML-документе?',
            order: 2,
            answers: {
              create: [
                { text: '<body>', isCorrect: false },
                { text: '<head>', isCorrect: false },
                { text: '<html>', isCorrect: true },
                { text: '<document>', isCorrect: false },
              ],
            },
          },
          {
            text: 'Какой тег делает текст жирным (семантически важным)?',
            order: 3,
            answers: {
              create: [
                { text: '<b>', isCorrect: false },
                { text: '<bold>', isCorrect: false },
                { text: '<strong>', isCorrect: true },
                { text: '<em>', isCorrect: false },
              ],
            },
          },
        ],
      },
    },
  });

  await prisma.quiz.create({
    data: {
      title: 'JavaScript: основы',
      description: 'Базовые вопросы по JavaScript для начинающих',
      questions: {
        create: [
          {
            text: 'Чему равно typeof null?',
            order: 1,
            answers: {
              create: [
                { text: '"null"', isCorrect: false },
                { text: '"undefined"', isCorrect: false },
                { text: '"object"', isCorrect: true },
                { text: '"boolean"', isCorrect: false },
              ],
            },
          },
          {
            text: 'Какой метод добавляет элемент в конец массива?',
            order: 2,
            answers: {
              create: [
                { text: 'append()', isCorrect: false },
                { text: 'push()', isCorrect: true },
                { text: 'add()', isCorrect: false },
                { text: 'insert()', isCorrect: false },
              ],
            },
          },
          {
            text: 'Что вернёт 0.1 + 0.2 === 0.3?',
            order: 3,
            answers: {
              create: [
                { text: 'true', isCorrect: false },
                { text: 'false', isCorrect: true },
                { text: 'undefined', isCorrect: false },
                { text: 'TypeError', isCorrect: false },
              ],
            },
          },
          {
            text: 'Какое ключевое слово создаёт блочную переменную?',
            order: 4,
            answers: {
              create: [
                { text: 'var', isCorrect: false },
                { text: 'let', isCorrect: true },
                { text: 'define', isCorrect: false },
                { text: 'dim', isCorrect: false },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
