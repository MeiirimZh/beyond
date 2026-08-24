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
        name: "Опорное число: от 10 до 20",
        tasksCount: 10,
        minNumber: 10,
        maxNumber: 20
    },
    {
        name: "Опорное число: от 90 до 100",
        tasksCount: 10,
        minNumber: 90,
        maxNumber: 100
    }
];

type Props = StackScreenProps<StackNavigatorParamList, "MultiplicationMode">;

export default function MultiplicationMode({ navigation, route }: Props) {
    return (
        <View style={ styles.container }>
            <FlatList
            data={ templates }
            renderItem={({ item }) => (
                <View style={{ padding: theme.spacing.sm }}>
                    <TouchableOpacity 
                        style={ styles.templateButton }
                        onPress={() => navigation.navigate("Training", { mode: "Multiplication", template: item })} >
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