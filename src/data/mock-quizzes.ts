import { Quiz } from '@/types/quiz';

export const mockQuizzes: Quiz[] = [
  {
    id: 'html-basics',
    title: 'Основы HTML',
    description: 'Проверь свои знания базовых тегов и структуры HTML',
    questions: [
      {
        id: 'q1',
        text: 'Какой тег используется для создания гиперссылки?',
        order: 1,
        answers: [
          { id: 'q1a1', text: '<link>', isCorrect: false },
          { id: 'q1a2', text: '<a>', isCorrect: true },
          { id: 'q1a3', text: '<href>', isCorrect: false },
          { id: 'q1a4', text: '<url>', isCorrect: false },
        ],
      },
      {
        id: 'q2',
        text: 'Какой элемент является корневым в HTML-документе?',
        order: 2,
        answers: [
          { id: 'q2a1', text: '<body>', isCorrect: false },
          { id: 'q2a2', text: '<head>', isCorrect: false },
          { id: 'q2a3', text: '<html>', isCorrect: true },
          { id: 'q2a4', text: '<document>', isCorrect: false },
        ],
      },
      {
        id: 'q3',
        text: 'Какой тег делает текст жирным (семантически важным)?',
        order: 3,
        answers: [
          { id: 'q3a1', text: '<b>', isCorrect: false },
          { id: 'q3a2', text: '<bold>', isCorrect: false },
          { id: 'q3a3', text: '<strong>', isCorrect: true },
          { id: 'q3a4', text: '<em>', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'js-fundamentals',
    title: 'JavaScript: основы',
    description: 'Базовые вопросы по JavaScript для начинающих',
    questions: [
      {
        id: 'q4',
        text: 'Чему равно typeof null?',
        order: 1,
        answers: [
          { id: 'q4a1', text: '"null"', isCorrect: false },
          { id: 'q4a2', text: '"undefined"', isCorrect: false },
          { id: 'q4a3', text: '"object"', isCorrect: true },
          { id: 'q4a4', text: '"boolean"', isCorrect: false },
        ],
      },
      {
        id: 'q5',
        text: 'Какой метод добавляет элемент в конец массива?',
        order: 2,
        answers: [
          { id: 'q5a1', text: 'append()', isCorrect: false },
          { id: 'q5a2', text: 'push()', isCorrect: true },
          { id: 'q5a3', text: 'add()', isCorrect: false },
          { id: 'q5a4', text: 'insert()', isCorrect: false },
        ],
      },
      {
        id: 'q6',
        text: 'Что вернёт 0.1 + 0.2 === 0.3?',
        order: 3,
        answers: [
          { id: 'q6a1', text: 'true', isCorrect: false },
          { id: 'q6a2', text: 'false', isCorrect: true },
          { id: 'q6a3', text: 'undefined', isCorrect: false },
          { id: 'q6a4', text: 'TypeError', isCorrect: false },
        ],
      },
      {
        id: 'q7',
        text: 'Какое ключевое слово создаёт блочную переменную?',
        order: 4,
        answers: [
          { id: 'q7a1', text: 'var', isCorrect: false },
          { id: 'q7a2', text: 'let', isCorrect: true },
          { id: 'q7a3', text: 'define', isCorrect: false },
          { id: 'q7a4', text: 'dim', isCorrect: false },
        ],
      },
    ],
  },
];

export function getQuizById(id: string): Quiz | undefined {
  return mockQuizzes.find((q) => q.id === id);
}
