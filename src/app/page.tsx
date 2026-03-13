'use client';

import QuizCard from '@/components/quiz/QuizCard';
import { mockQuizzes } from '@/data/mock-quizzes';

export default function HomePage() {
  // test mock cards
  const handleOnStartClick = (title: string) => {
    console.log('hi', title);
  };

  return (
    <main>
      <h2>Hi there</h2>

      {mockQuizzes.map((quiz, index) => {
        return (
          <QuizCard
            key={index}
            title={quiz.title}
            description={quiz.description}
            questionsCount={quiz.questions.length}
            onStart={() => handleOnStartClick(quiz.title)}
          ></QuizCard>
        );
      })}
    </main>
  );
}
