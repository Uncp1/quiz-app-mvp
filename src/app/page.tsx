import QuizList from '@/components/quiz/QuizList';
import { prisma } from '@/lib/prisma';

export default async function HomePage() {
  const quizzes = await prisma.quiz.findMany({
    include: { questions: true },
  });

  const quizItems = quizzes.map((quiz) => ({
    id: quiz.id,
    title: quiz.title,
    description: quiz.description,
    questionsCount: quiz.questions.length,
  }));

  return (
    <main>
      <h2>Hi there</h2>

      <QuizList quizzes={quizItems} />
    </main>
  );
}
