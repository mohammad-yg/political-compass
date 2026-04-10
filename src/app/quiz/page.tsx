"use client";
import { redirect } from "next/navigation";
import { QuestionCard } from "./components/QuestionCard";
import { useQuizStore } from "./store/quiz-store";
import routes from "@/src/utils/routes";
import { useMounted } from "@/src/utils/hooks/useMounted";

const QuizPage = () => {
  const {
    currentQuestion: getCurrentQuestion,
    currentIndex,
    questions,
    answers,
    hasHydrate,
    currentQuestionAnswer,
    next,
    prev,
    answerQuestion,
  } = useQuizStore();

  const currentQuestion = getCurrentQuestion();
  const answer = currentQuestionAnswer();
  const mounted = useMounted();

  if (!mounted && Object.entries(answers).length === questions.length)
    return redirect(routes.result);

  if (!hasHydrate) return "loading...";

  return (
    <QuestionCard
      question={currentQuestion}
      onAnswer={answerQuestion}
      onNext={next}
      onPrev={prev}
      hasPrev={currentIndex !== 0}
      isLast={currentIndex === questions.length - 1}
      answer={answer}
    />
  );
};

export default QuizPage;
