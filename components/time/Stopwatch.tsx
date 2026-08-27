import { View, Text, StyleSheet } from "react-native";

import { theme } from "../../src/theme";

type Props = {
    elapsedTime: number
};

export default function Stopwatch({ elapsedTime }: Props) {
    return (
        <View style={ styles.container }>
            <Text style={ styles.text }>{ elapsedTime }</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',

        width: 60,
        height: 60,

        borderRadius: 30,
        borderStyle: 'solid',
        borderWidth: 2,
        borderColor: theme.colors.textMuted,
    },
    text: {
        fontSize: 16,
        color: theme.colors.textMuted
    }
});