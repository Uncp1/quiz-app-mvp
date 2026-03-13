'use client';

import { useState } from 'react';

type Phase = 'intro' | 'question' | 'results';
const useQuiz = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Map<number, string>>(new Map()); //mb string, string

  const restartQuiz = () => {
    setPhase('intro');
    setCurrentQuestionIndex(0);
    setUserAnswers(new Map());
  };
  return { phase, userAnswers, restartQuiz };
};

export default useQuiz;
