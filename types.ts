export type TrainingMode = {
    id: number,
    name: string,
    display_text: string
};

export type TrainingTemplate = {
    name: string,
    tasksCount: number,
    minNumber: number,
    maxNumber: number
};

export type AnswerMethod = "Choice" | "Input";

export type Problem = {
    id: number,
    expression: string,
    mode_id: number,
    is_solved: boolean,
    seconds_taken: number,
    date: Date
};