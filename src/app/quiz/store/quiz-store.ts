import { create } from "zustand"
import { Question } from "../types/question.types"
import { createJSONStorage, persist } from "zustand/middleware"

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
            questions: [
                {
                    id: 1,
                    text: "نقش دولت در اقتصاد باید چگونه باشد؟",
                    options: [
                        { id: "a", text: "دولت باید کنترل کامل صنایع اصلی را در دست داشته باشد", value: "L:2" },
                        { id: "b", text: "دولت باید مقرراتی برای جلوگیری از نابرابری وضع کند", value: "L:1" },
                        { id: "c", text: "بازار آزاد باید نقش اصلی را داشته باشد", value: "R1" },
                        { id: "d", text: "اقتصاد باید کاملاً آزاد و بدون دخالت دولت باشد", value: "R2" },
                    ],
                },
                {
                    id: 2,
                    text: "در مورد مالیات چه نظری دارید؟",
                    options: [
                        { id: "a", text: "مالیات باید بالا باشد تا خدمات عمومی تقویت شود", value: "L:2" },
                        { id: "b", text: "مالیات متوسط برای حفظ تعادل اقتصادی مناسب است", value: "L:1" },
                        { id: "c", text: "مالیات باید کاهش یابد", value: "R:1" },
                        { id: "d", text: "مالیات حداقلی یا نزدیک به صفر باشد", value: "R:2" },
                    ],
                },
                {
                    id: 3,
                    text: "مالکیت منابع طبیعی باید چگونه باشد؟",
                    options: [
                        { id: "a", text: "کاملاً در اختیار دولت باشد", value: "L:2" },
                        { id: "b", text: "عمدتاً دولتی با مشارکت بخش خصوصی", value: "L:1" },
                        { id: "c", text: "بیشتر در اختیار بخش خصوصی باشد", value: "R:1" },
                        { id: "d", text: "کاملاً خصوصی باشد", value: "R:2" },
                    ],
                },
            ],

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