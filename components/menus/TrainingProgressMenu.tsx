import { View, Text, StyleSheet } from "react-native";

import { theme } from "../../src/theme";

type Props = {
    total: number,
    completed: number
};

export default function TrainingProgressMenu({ total, completed }: Props) {
    return (
        <View style={ styles.container }>
            { total <= 10 &&
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', gap: theme.spacing.md }}>
                { Array.from(
                    { length: completed },
                    (_, i) => <View key={i} style={[ styles.task, { backgroundColor: theme.colors.textMuted } ]} /> )
                }
                { completed < total &&
                    <View style={[ styles.task, { backgroundColor: theme.colors.primary } ]} />
                }
                { Array.from(
                    { length: total - completed - 1 },
                    (_, i) => <View key={i} style={[ styles.task, { backgroundColor: theme.colors.bgDark } ]} /> )
                }
                </View>
            }

            { total > 10 &&
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 18 }}>{ completed }/{ total }</Text>
                </View>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 40,
    },
    task: {
        width: 20, 
        height: 20,
        borderRadius: 10,
    }
});