export type TrainingModeDB = {
    id: number,
    name: string,
    display_text: string
};

export type TrainingMode = "Addition" | "Subtaction" | "Multiplication" | "Division" | "Power";

export type TrainingTemplate = {
    name: string,
    tasksCount: number,
    minNumber: number,
    maxNumber: number
};

export type AnswerMethod = "Choice" | "Input";