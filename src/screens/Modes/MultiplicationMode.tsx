import { View, Text, FlatList, TouchableOpacity, StyleSheet, Touchable } from "react-native";

import { theme } from "../../theme";

const templates = [
    {
        name: "Таблица умножения",
        minNumber: 1,
        maxNumber: 10
    },
    {
        name: "Опорное число: от 10 до 20",
        minNumber: 10,
        maxNumber: 20
    },
    {
        name: "Опорное число: от 90 до 100",
        minNumber: 90,
        maxNumber: 100
    }
];

export default function MultiplicationMode() {
    return (
        <View style={ styles.container }>
            <FlatList
            data={ templates }
            renderItem={({ item }) => (
                <View style={{ padding: theme.spacing.sm }}>
                    <TouchableOpacity style={ styles.templateButton }>
                        <Text style={{ fontWeight: 'bold' }}>{ item.name }</Text>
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