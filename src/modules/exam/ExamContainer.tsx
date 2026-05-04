import { useEffect } from 'react';

import { ExamCard } from './components/ExamCard';
import { examRegistry } from './exam-registry';
import { useExam } from './hooks/use-exam';

import { LoadingPage } from '@/src/components/loading';
import paths from '@/src/lib/paths';

type Props = {
  redirect: (path: string) => void;
};

export const ExamContainer = ({ redirect }: Props) => {
  const { handleAnswer, handleFinish, handleGoNext, handleGoPrev, ...state } =
    useExam({
      initExam: examRegistry.initExam,
      finishExam: examRegistry.finishExam,
      saveProgress: examRegistry.saveProgress,
    });

  useEffect(() => {
    if (state.status === 'finished') {
      redirect(paths.result);
    }
  }, [redirect, state.status]);

  if (state.status === 'error') throw state.error;

  if (state.status !== 'ready') return <LoadingPage />;

  //now status should be ready
  return (
    <ExamCard
      question={state.currentQuestion}
      value={state.currentQuestion.value}
      isFirst={state.isFirst}
      isLast={state.isLast}
      canGoNext={state.canGoNext}
      onAnswer={handleAnswer}
      onNext={handleGoNext}
      onPrev={handleGoPrev}
      onFinish={handleFinish}
    />
  );
};
