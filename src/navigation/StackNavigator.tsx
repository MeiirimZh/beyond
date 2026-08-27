import { useState } from "react";

import { StackNavigatorParamList } from "./types";

import { SQLiteProvider } from "expo-sqlite";
import DatabaseInitializer from "../database/DatabaseInitializer";

import { createStackNavigator } from "@react-navigation/stack";
import Home from "../screens/Home";
import Settings from "../screens/Settings";
import Progress from "../screens/Progress";
import AdditionMode from "../screens/Modes/AdditionMode";
import SubtractionMode from "../screens/Modes/SubtractionMode";
import MultiplicationMode from "../screens/Modes/MultiplicationMode";
import DivisionMode from "../screens/Modes/DivisionMode";
import PowerMode from "../screens/Modes/PowerMode";
import Training from "../screens/Training";
import TrainingResults from "../screens/TrainingResults";

import { theme } from "../theme";

const Stack = createStackNavigator<StackNavigatorParamList>();

export default function StackNavigator() {
    const [ ready, setReady ] = useState<boolean>(false);

    if (!ready) {
        return (
            <DatabaseInitializer onReady={() => {
                setReady(true);
            }} />
        )
    }

    return (
        <SQLiteProvider
        databaseName="local.db"
        options={{ useNewConnection: false }}>
            <Stack.Navigator screenOptions={{
                headerTitleStyle: {
                    color: theme.colors.text
                },
                headerStyle: {
                    height: 100
                }
            }}>
                <Stack.Screen name="Home" component={ Home } options={{ title: 'Beyond' }} />
                <Stack.Screen name="Settings" component={ Settings } options={{ title: 'Настройки' }} />
                <Stack.Screen name="Progress" component={ Progress } options={{ title: 'Прогресс' }} />
                <Stack.Screen name="AdditionMode" component={ AdditionMode } options={{ title: 'Сложение' }} />
                <Stack.Screen name="SubtractionMode" component={ SubtractionMode } options={{ title: 'Вычитание' }} />
                <Stack.Screen name="MultiplicationMode" component={ MultiplicationMode } options={{ title: 'Умножение' }} />
                <Stack.Screen name="DivisionMode" component={ DivisionMode } options={{ title: 'Деление' }} />
                <Stack.Screen name="PowerMode" component={ PowerMode } options={{ title: 'Возведение в степень' }} />
                <Stack.Screen name="Training" component={ Training } />
                <Stack.Screen name="TrainingResults" component={ TrainingResults } />
            </Stack.Navigator>
        </SQLiteProvider>
    )
}