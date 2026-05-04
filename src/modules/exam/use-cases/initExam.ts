import {
  GetSavedProgress,
  InitExam,
  LoadQuestions,
  MergeProgress,
} from '../types';

type InitExamDeps = {
  loadQuestions: LoadQuestions;
  getSavedProgress: GetSavedProgress;
  mergeProgress: MergeProgress;
};

export const createInitExam =
  (deps: InitExamDeps): InitExam =>
  () => {
    const questionsResult = deps.loadQuestions();
    const saved = deps.getSavedProgress();

    if (!questionsResult.success) {
      return questionsResult;
    }
    const questions = questionsResult.data;

    if (!saved) return { success: true, data: { type: 'fresh', questions } };

    const { questions: merged, isValid } = deps.mergeProgress(questions, saved);

    if (!isValid) return { success: true, data: { type: 'fresh', questions } };

    return { success: true, data: { type: 'resume', questions: merged } };
  };
