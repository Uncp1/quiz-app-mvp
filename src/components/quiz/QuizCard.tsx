'use client';

import { FC } from 'react';
import { Text, Badge, Group, Button } from '@mantine/core';

interface QuizCardProps {
  title: string;
  description: string | null;
  questionsCount?: number;
  onStart?: () => void;
}

const QuizCard: FC<QuizCardProps> = ({ title, description, questionsCount, onStart }) => {
  return (
    <div>
      <Group justify="space-between" mb="xs">
        <Text fw={500} size="lg">
          {title}
        </Text>
        {questionsCount !== undefined && (
          <Badge variant="light">
            {questionsCount}{' '}
            {
              // ха-ха русский сложнее позже стоит поменять
              questionsCount === 1 ? 'вопрос' : 'вопросов'
            }
          </Badge>
        )}
      </Group>
      {description && (
        <Text size="sm" c="dimmed" lineClamp={2}>
          {description}
        </Text>
      )}

      <Button fullWidth mt="md" radius="md" onClick={onStart}>
        Начать квиз
      </Button>
    </div>
  );
};

export default QuizCard;
