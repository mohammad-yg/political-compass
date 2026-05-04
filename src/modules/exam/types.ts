import { ApiClient } from '@/src/lib/api-client/types';
import { Logger } from '@/src/lib/logging/types';
import { Result } from '@/src/utils/result';

export interface Option {
  title: string;
  value: string;
}

export interface Question {
  id: string;
  title: string;
  options: Option[];
}

export interface QuestionWithAnswer extends Question {
  value?: string;
}

export interface Answer {
  id: string;
  value: string;
}

export type ExamApiClient = ApiClient;

export type QuestionRepository = {
  getAll: (logger?: Logger) => Result<Question[]>;
};

//
// use cases :
//

//LoadQuestions
export type LoadQuestions = (logger?: Logger) => LoadQuestionsResult;
export type LoadQuestionsResult = Result<Question[]>;

//SubmitAnswers
export type SubmitAnswers = (
  answers: { id: string; value: string },
  logger: Logger
) => Promise<Result>;

//GetSavedProgress
export type GetSavedProgress = (logger?: Logger) => SavedProgress | null;
export type SavedProgress = {
  answers: Answer[];
};

//MergeProgress
export type MergeProgress = (
  questions: QuestionWithAnswer[],
  saved: SavedProgress,
  logger?: Logger
) => MergeProgressResult;
export type MergeProgressResult = {
  questions: Question[];
  isValid: boolean;
};

//InitExam
export type InitExam = (logger?: Logger) => Result<InitExamResult>;
export type InitExamResult =
  | { type: 'fresh'; questions: Question[] }
  | { type: 'resume'; questions: Question[] };

//FinishExam
export type FinishExam = (answers: Answer[]) => Result;

//SaveProgress
export type SaveProgress = (answers: Answer[]) => void;
