"use client";
import { Button } from "@/src/components/ul/Button";
import { RadioGroup, RadioItem } from "@/src/components/ul/RadioGroup";
import { FC } from "react";
import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/react/24/outline";
import type { Question } from "../types/question.types";
import { useRouter } from "next/navigation";
import routes from "@/src/utils/routes";

type Props = {
  question: Question;
  hasPrev: boolean;
  isLast: boolean;
  answer: string;
  onAnswer: (questionId: number, answer: string) => void;
  onNext: () => void;
  onPrev: () => void;
};

export const QuestionCard: FC<Props> = ({
  question,
  hasPrev,
  isLast,
  answer,
  onAnswer,
  onNext,
  onPrev,
}) => {
  const navigation = useRouter();

  const handleFinish = () => {
    navigation.push(routes.result);
  };

  return (
    <div className="p-2">
      <div>
        <h5 className="font-bold text-lg">
          {question.id}-{question.text}
        </h5>
        <RadioGroup
          className="mt-8"
          name={question.id.toString()}
          value={answer}
          onChange={(value) => onAnswer(question.id, value)}
        >
          {question.options.map((option) => (
            <RadioItem key={option.id} value={option.value}>
              {option.text}
            </RadioItem>
          ))}
        </RadioGroup>
      </div>
      <div className="absolute bottom-2 right-2 left-2 flex gap-2">
        {hasPrev && (
          <Button className="flex-2 gap-2" variant="secondary" onClick={onPrev}>
            <ChevronRightIcon className="size-4" />
            قبلی
          </Button>
        )}
        {!isLast && (
          <Button className="flex-3 gap-2" disabled={!answer} onClick={onNext}>
            بعدی
            <ChevronLeftIcon className="size-4" />
          </Button>
        )}
        {isLast && (
          <Button
            className="flex-3 gap-2"
            disabled={!answer}
            onClick={handleFinish}
          >
            اتمام و مشاهده نتیجه
          </Button>
        )}
      </div>
    </div>
  );
};
