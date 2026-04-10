import { create } from "zustand"
import { Question } from "../types/question.types"
import { createJSONStorage, persist } from "zustand/middleware"
import content from '@/src/lib/content.json'

export type Answers = Record<number, string>

type QuizStore = {
    questions: Question[]
    currentIndex: number
    answers: Answers

    hasHydrate: boolean
    setHasHydrated: (state: boolean) => void;

    currentQuestion: () => Question
    currentQuestionAnswer: () => string
    answerQuestion: (questionId: number, answer: string) => void
    getAnswers: () => Answers,

    next: () => void
    prev: () => void

    result: () => number
}

export const useQuizStore = create<QuizStore>()(
    persist((set, get) => (
        {
            hasHydrate: false,
            setHasHydrated: (state) => set({ hasHydrate: state }),
            questions: content.questions.map((quesContent, index) => ({
                id: index,
                text: quesContent.title,
                options: quesContent.options.map((opContent, opIndex) => ({
                    id: `${index},${opIndex}`, text: opContent.title, value: opContent.value
                }))
            })),

            currentIndex: 0,
            answers: {},

            currentQuestion: () => {
                const { questions, currentIndex } = get()
                return questions[currentIndex]
            },
            currentQuestionAnswer: () => {
                const { answers, questions, currentIndex } = get()
                return answers[questions[currentIndex].id] || ""
            },
            getAnswers: () => get().answers,

            answerQuestion: (questionId, answer) => {
                set((state) => ({
                    answers: {
                        ...state.answers,
                        [questionId]: answer,
                    },
                }))
            },

            next: () => {
                const { currentIndex, questions } = get()
                if (currentIndex < questions.length - 1) {
                    set({ currentIndex: currentIndex + 1 })
                }
            },

            prev: () => {
                const { currentIndex } = get()
                if (currentIndex > 0) {
                    set({ currentIndex: currentIndex - 1 })
                }
            },

            result: () => {
                return 0;
            },
        }
    ), {
        name: 'quiz',
        storage: createJSONStorage(() => localStorage),
        onRehydrateStorage: () => (state) => {
            state?.setHasHydrated(true);
        },
    })
)