import { TrainingMode, TrainingTemplate } from "../../types";

export type StackNavigatorParamList = {
    Home: undefined,
    AdditionMode: undefined,
    SubtractionMode: undefined,
    MultiplicationMode: undefined,
    DivisionMode: undefined,
    PowerMode: undefined,
    Training: {
        mode: TrainingMode | undefined,
        template: TrainingTemplate
    },
    TrainingResults: undefined,
    Progress: undefined,
    Settings: undefined
};