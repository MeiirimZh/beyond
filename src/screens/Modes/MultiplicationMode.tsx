import useTrainingModes from "../../hooks/useTrainingModes";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../../navigation/types";

import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

import { theme } from "../../theme";

const templates = [
    {
        name: "Таблица умножения",
        tasksCount: 10,
        minNumber: 1,
        maxNumber: 10
    },
    {
        name: "Опорное число: от 11 до 19",
        tasksCount: 10,
        minNumber: 11,
        maxNumber: 19
    },
    {
        name: "Опорное число: от 91 до 99",
        tasksCount: 10,
        minNumber: 91,
        maxNumber: 99
    }
];

type Props = StackScreenProps<StackNavigatorParamList, "MultiplicationMode">;

export default function MultiplicationMode({ navigation, route }: Props) {
    const { trainingModes } = useTrainingModes();

    const appropriateMode = trainingModes.find(mode => mode.name == "Умножение");

    return (
        <View style={ styles.container }>
            <FlatList
            data={ templates }
            renderItem={({ item }) => (
                <View style={{ padding: theme.spacing.sm }}>
                    <TouchableOpacity 
                        style={ styles.templateButton }
                        onPress={() => navigation.navigate("Training", { mode: appropriateMode, template: item })} >
                        <Text style={{ fontWeight: 'bold' }}>{ item.name }</Text>
                        <Text>Кол-во задач: { item.tasksCount }</Text>
                        <Text>Мин. число: { item.minNumber }</Text>
                        <Text>Макс число: { item.maxNumber }</Text>
                    </TouchableOpacity>
                </View>
            )}
            ItemSeparatorComponent={() => <View style={{ height: theme.spacing.md }} />}
            showsVerticalScrollIndicator={ false } />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.md
    },
    templateButton: {
        backgroundColor: theme.colors.bgLight,

        borderRadius: 10,

        elevation: 5,

        padding: theme.spacing.md
    }
});