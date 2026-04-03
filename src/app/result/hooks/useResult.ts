import { Answers } from "../../quiz/store/quiz-store"

type Result = {
    y: number,
    x: number,
}

export const useResult = (answers: Answers): Result | null => {
    const xAnswers: number[] = [];
    const yAnswers: number[] = [];

    Object.values(answers).forEach(ans => {
        const [direction, value] = ans.trim().toLowerCase().split(":")
        console.log({ answers: JSON.stringify(answers), direction, value });


        if (direction === "r")
            xAnswers.push(+value)

        if (direction === "l")
            xAnswers.push(-+value)

        if (direction === "at")
            yAnswers.push(+value)
        if (direction === "lb")
            yAnswers.push(-+value)
    })

    let x = 0;
    xAnswers.forEach(val => {
        x += val
    });
    x = x / xAnswers.length;

    let y = 0;
    yAnswers.forEach(val => {
        y += val
    });
    y /= xAnswers.length;

    return { x, y }
}