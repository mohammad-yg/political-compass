import { useReducer, useEffect } from 'react';

import { toAnswers } from '../mapper';
import {
  QuestionWithAnswer,
  InitExam,
  FinishExam,
  SaveProgress,
} from '../types';

import { ResultError } from '@/src/utils/result';

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: ResultError }
  | {
      status: 'ready';
      questions: QuestionWithAnswer[];
      currentIndex: number;
    }
  | { status: 'finished' };

type Action =
  | { type: 'FETCH_STARTED' }
  | { type: 'GO_NEXT' }
  | { type: 'GO_PREV' }
  | { type: 'ANSWER'; value: string }
  | { type: 'FINISH' }
  | { type: 'LOAD_SUCCESS'; data: QuestionWithAnswer[] }
  | { type: 'LOAD_ERROR'; error: ResultError };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'FETCH_STARTED':
      return { status: 'loading' };

    case 'GO_NEXT':
      if (state.status !== 'ready') return state;
      return { ...state, currentIndex: state.currentIndex + 1 };

    case 'GO_PREV':
      if (state.status !== 'ready') return state;
      return { ...state, currentIndex: state.currentIndex - 1 };

    case 'ANSWER':
      if (state.status !== 'ready') return state;
      return {
        ...state,
        questions: [
          ...state.questions.map((q, i) =>
            i === state.currentIndex ? { ...q, value: action.value } : q
          ),
        ],
      };

    case 'FINISH':
      return { status: 'finished' };

    case 'LOAD_SUCCESS':
      const notAnsweredQuestions = action.data.filter((q) => !q.value?.trim());
      const answeredQuestions = action.data.filter((q) => !!q.value?.trim());

      const sortedQuestions = [...answeredQuestions, ...notAnsweredQuestions];

      if (notAnsweredQuestions.length === 0) return { status: 'finished' };

      const currentIndex = Math.max(answeredQuestions.length - 1, 0);

      return {
        status: 'ready',
        questions: sortedQuestions,
        currentIndex: currentIndex,
      };

    case 'LOAD_ERROR':
      return { status: 'error', error: action.error };

    default:
      return state;
  }
};

type Dependencies = {
  initExam: InitExam;
  finishExam: FinishExam;
  saveProgress: SaveProgress;
};

export const useExam = (deps: Dependencies) => {
  const { initExam, finishExam, saveProgress } = deps;
  const [state, dispatch] = useReducer(reducer, { status: 'idle' });

  useEffect(() => {
    const result = initExam();

    if (result.success)
      dispatch({ type: 'LOAD_SUCCESS', data: result.data.questions });
    else dispatch({ type: 'LOAD_ERROR', error: result.error });
  }, [initExam]);

  const handleGoNext = () => {
    dispatch({ type: 'GO_NEXT' });
  };

  const handleGoPrev = () => {
    dispatch({ type: 'GO_PREV' });
  };

  const handleFinish = () => {
    if (state.status !== 'ready') return;

    const useCaseResult = finishExam(toAnswers(state.questions));

    if (!useCaseResult.success) return;

    dispatch({ type: 'FINISH' });
  };

  const handleAnswer = (value: string) => {
    if (state.status !== 'ready') return;

    saveProgress(toAnswers(state.questions));

    dispatch({ type: 'ANSWER', value });
  };

  if (state.status === 'ready')
    return {
      ...state,
      currentQuestion: state.questions[state.currentIndex],
      totalLength: state.questions.length,
      isFirst: state.currentIndex === 0,
      isLast: state.currentIndex === state.questions.length - 1,
      canGoNext: !!state.questions[state.currentIndex].value,
      handleGoNext,
      handleGoPrev,
      handleFinish,
      handleAnswer,
    };

  return {
    ...state,
    handleGoNext,
    handleGoPrev,
    handleFinish,
    handleAnswer,
  };
};
