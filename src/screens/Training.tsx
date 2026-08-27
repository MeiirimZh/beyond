import { useState, useEffect, useLayoutEffect, useRef } from "react";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import TrainingProgressMenu from "../../components/menus/TrainingProgressMenu";
import SimpleExpression from "../../components/expressions/SimpleExpression";
import Stopwatch from "../../components/time/Stopwatch";

import { TrainingMode, AnswerMethod } from "../../types";

import { theme } from "../theme";

import { RandomRange } from "../utils/random";

type Props = StackScreenProps<StackNavigatorParamList, "Training">;

const generateTask = (mode: TrainingMode, minNum: number, maxNum: number) => {
    let operation;

    switch (mode) {
        case "Addition":
            operation = "+";
            break;
        case "Subtaction":
            operation = "-";
            break;
        case "Multiplication":
            operation = "*";
            break;
        case "Division":
            operation = "/";
            break;
        default:
            break;
    }

    if (mode == "Addition" || mode == "Subtaction" || mode == "Multiplication" || mode == "Division") {
        const expression = `${RandomRange(minNum, maxNum)} ${operation} ${RandomRange(minNum, maxNum)}`;

        return [expression, eval(expression)];
    }

    return ["", 0];
};

export default function Training({ navigation, route }: Props) {
    const mode = route.params.mode;
    const template = route.params.template;

    const [ answerMethod, setAnswerMethod ] = useState<AnswerMethod>("Input");
    const [ userInput, setUserInput ] = useState<string>("");

    const [ completed, setCompleted ] = useState<number>(0);
    const [ expression, setExpression ] = useState<string>("");
    const [ answer, setAnswer ] = useState<number>(0);

    const [ isRunning, setIsRunning ] = useState<boolean>(true);
    const [ elapsedTime, setElapsedTime ] = useState<number>(0);
    const intervalIdRef = useRef(0);

    useLayoutEffect(() => {
        navigation.setOptions({
            title: template.name
        });

        const task = generateTask(mode, template.minNumber, template.maxNumber);

        setExpression(task[0]);
        setAnswer(task[1]);
    }, []);

    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(prev => prev + 1)
            }, 1000);
        }

        return () => {
            clearInterval(intervalIdRef.current);
        }
    }, [isRunning]);

    useEffect(() => {
        if (parseInt(userInput) == answer) {
            setCompleted(prev => prev + 1);
            setUserInput("");
            setElapsedTime(0);

            const task = generateTask(mode, template.minNumber, template.maxNumber);
            setExpression(task[0]);
            setAnswer(task[1]);
        }

        if (completed == template.tasksCount) {
            setIsRunning(false);
            navigation.navigate("Home");
        }
    }, [userInput]);

    const updateUserInput = (s: string) => {
        if (s == "DEL") {
            setUserInput(prev => prev.slice(0, -1));
        }
        else if (s == "CLEAR") {
            setUserInput("");
        }
        else {
            setUserInput(prev => prev + s);
        }
    };

    return (
        <View style={ styles.container }>
            <TrainingProgressMenu total={ template.tasksCount } completed={ completed } />

            <View style={ styles.expressionContainer }>
                <SimpleExpression expression={ expression } />
            </View>

            <Stopwatch elapsedTime={ elapsedTime } />

            <View style={ styles.answerContainer }>
                <View style={{ 
                    width: 150,
                    height: 40, 
                    borderRadius: 10,
                    elevation: 5,
                    backgroundColor: theme.colors.bgLight,
                    padding: theme.spacing.sm 
                }}>
                    <Text style={{ fontSize: 24 }}>{ userInput }</Text>
                </View>
                { answerMethod == "Input" &&
                <View style={{ gap: theme.spacing.md }}>
                    <View style={ styles.row }>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("7")}>
                            <Text style={ styles.answerInputButtonText }>7</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("8")}>
                            <Text style={ styles.answerInputButtonText }>8</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("9")}>
                            <Text style={ styles.answerInputButtonText }>9</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={ styles.row }>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("4")}>
                            <Text style={ styles.answerInputButtonText }>4</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("5")}>
                            <Text style={ styles.answerInputButtonText }>5</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("6")}>
                            <Text style={ styles.answerInputButtonText }>6</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={ styles.row }>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("1")}>
                            <Text style={ styles.answerInputButtonText }>1</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("2")}>
                            <Text style={ styles.answerInputButtonText }>2</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("3")}>
                            <Text style={ styles.answerInputButtonText }>3</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={ styles.row }>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("0")}>
                            <Text style={ styles.answerInputButtonText }>0</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("DEL")}>
                            <Text style={ styles.answerInputButtonText }>←</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={ styles.answerInputButton } onPress={() => updateUserInput("CLEAR")}>
                            <Text style={ styles.answerInputButtonText }>⊗</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                }
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        gap: theme.spacing.lg,
        padding: theme.spacing.md
    },

    expressionContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 300,
        height: 150,
        borderRadius: 10,
        elevation: 5,
        backgroundColor: theme.colors.bgLight
    },

    answerContainer: {
        alignItems: 'center',
        gap: theme.spacing.md,
        height: 300,
        padding: theme.spacing.md
    },
    answerInputButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50,
        borderRadius: 10,
        elevation: 5,
        backgroundColor: theme.colors.bgLight
    },
    answerInputButtonText: {
        fontSize: 20
    },

    row: {
        flexDirection: 'row',
        gap: theme.spacing.md,
    }
});