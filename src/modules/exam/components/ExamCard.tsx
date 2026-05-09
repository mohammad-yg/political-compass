import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { FC } from 'react';

import { Question } from '../types';

import { Button, RadioGroup, RadioItem } from '@/src/components/ul';

type Props = {
  question: Question;
  value?: string;
  isFirst: boolean;
  isLast: boolean;
  canGoNext: boolean;
  onAnswer: (value: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onFinish: () => void;
};

export const ExamCard: FC<Props> = ({
  question,
  value = '',
  isFirst,
  isLast,
  canGoNext,
  onAnswer,
  onNext,
  onPrev,
  onFinish,
}) => {
  return (
    <div className="p-2">
      <div>
        <h5 className="font-bold text-lg">{question.title}</h5>
        <RadioGroup
          className="mt-8"
          name={question.id.toString()}
          value={value}
          onChange={onAnswer}
        >
          {question.options.map((option, index) => (
            <RadioItem key={index} value={option.value}>
              {option.title}
            </RadioItem>
          ))}
        </RadioGroup>
      </div>
      <div className="absolute bottom-6 right-2 left-2 flex gap-2">
        {!isFirst && (
          <Button
            className="flex-2 gap-2"
            variant="secondary"
            onClick={onPrev}
            size="lg"
          >
            <ChevronRightIcon className="size-4" />
            قبلی
          </Button>
        )}
        {!isLast && (
          <Button
            className="flex-3 gap-2"
            size="lg"
            disabled={!canGoNext}
            onClick={onNext}
          >
            بعدی
            <ChevronLeftIcon className="size-4" />
          </Button>
        )}
        {isLast && (
          <Button
            className="flex-3 gap-2"
            size="lg"
            disabled={!canGoNext}
            onClick={onFinish}
          >
            اتمام و مشاهده نتیجه
          </Button>
        )}
      </div>
    </div>
  );
};
