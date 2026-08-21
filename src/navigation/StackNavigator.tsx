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
                <Stack.Screen name="Settings" component={ Settings } />
                <Stack.Screen name="Progress" component={ Progress } />
                <Stack.Screen name="AdditionMode" component={ AdditionMode } />
                <Stack.Screen name="SubtractionMode" component={ SubtractionMode } />
                <Stack.Screen name="MultiplicationMode" component={ MultiplicationMode } />
                <Stack.Screen name="DivisionMode" component={ DivisionMode } />
                <Stack.Screen name="PowerMode" component={ PowerMode } />
            </Stack.Navigator>
        </SQLiteProvider>
    )
}