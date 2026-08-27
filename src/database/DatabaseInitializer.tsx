import { SQLiteProvider } from "expo-sqlite";
import * as TrainingModesQueries from "./queries/TrainingModesQueries";
import * as ProblemsQueries from "./queries/ProblemsQueries";

import { View, ActivityIndicator, Text, StyleSheet } from "react-native";

import { theme } from "../theme";

type Props = {
    onReady: () => void
}

export default function DatabaseInitializer({ onReady }: Props) {
    return (
        <View style={ styles.container }>
            <ActivityIndicator size="large" color={ theme.colors.text } />
            <Text style={ styles.loadingMessage }>
                Загрузка базы данных...
            </Text>

            <SQLiteProvider 
            databaseName="local.db"
            onInit={async (db) => {
                await db.execAsync(TrainingModesQueries.DROP_TABLE);
                await db.execAsync(TrainingModesQueries.CREATE_TABLE);

                await db.runAsync(TrainingModesQueries.INSERT, ["Сложение", "x + y = z"]);
                await db.runAsync(TrainingModesQueries.INSERT, ["Вычитание", "x - y = z"]);
                await db.runAsync(TrainingModesQueries.INSERT, ["Умножение", "x * y = z"]);
                await db.runAsync(TrainingModesQueries.INSERT, ["Деление", "x / y = z"]);
                await db.runAsync(TrainingModesQueries.INSERT, ["Возведение в степень", "xʸ = z"]);

                await db.execAsync(ProblemsQueries.CREATE_TABLE);

                onReady();
            }}>
                    <></>
            </SQLiteProvider>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing.sm
    },
    loadingMessage: {
        color: theme.colors.textMuted
    }
});