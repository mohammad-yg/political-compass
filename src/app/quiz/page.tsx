"use client";
import { QuestionCard } from "./components/QuestionCard";
import { useQuizStore } from "./store/quiz-store";

const QuizPage = () => {
  const {
    currentQuestion: getCurrentQuestion,
    currentIndex,
    questions,
    currentQuestionAnswer,
    next,
    prev,
    answerQuestion,
  } = useQuizStore();

  const currentQuestion = getCurrentQuestion();
  const answer = currentQuestionAnswer();

  return (
    <div>
      <QuestionCard
        question={currentQuestion}
        onAnswer={answerQuestion}
        onNext={next}
        onPrev={prev}
        hasPrev={currentIndex !== 0}
        isLast={currentIndex === questions.length - 1}
        answer={answer}
      />
    </div>
  );
};

export default QuizPage;
