'use client';

import { useRouter } from 'next/navigation';
import QuizCard from './QuizCard';

interface QuizItem {
  id: string;
  title: string;
  description: string | null;
  questionsCount: number;
}
interface QuizListProps {
  quizzes: QuizItem[];
}

export default function QuizList({ quizzes }: QuizListProps) {
  const router = useRouter();

  const handleStart = (quizId: string) => {
    router.push(`/quiz/${quizId}`);
  };

  return (
    <>
      {quizzes.map((quiz) => {
        return (
          <QuizCard
            key={quiz.id}
            title={quiz.title}
            description={quiz.description}
            questionsCount={quiz.questionsCount}
            onStart={() => handleStart(quiz.id)}
          ></QuizCard>
        );
      })}
    </>
  );
}
