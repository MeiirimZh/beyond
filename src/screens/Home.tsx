import { useLayoutEffect } from "react";
import useTrainingModes from "../hooks/useTrainingModes";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import IconButton from "../../components/buttons/IconButton";

import { theme } from "../theme";

type Props = StackScreenProps<StackNavigatorParamList, "Home">;

const modeRoutes = {
    1: "AdditionMode",
    2: "SubtractionMode",
    3: "MultiplicationMode",
    4: "DivisionMode",
    5: "PowerMode"
} as const;

export default function Home({ navigation, route }: Props) {
    const { trainingModes, loadTrainingModes } = useTrainingModes();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <View style={ styles.navMenu }> 
                    <IconButton icon="settings" onPress={ () => {} } />
                    <IconButton icon="bar-chart" onPress={ () => {} } />
                </View>
            )
        });
    }, []);

    return (
        <View style={ styles.container }>
            <FlatList
                data={ trainingModes }
                renderItem={({ item }) => (
                    <View style={{ padding: theme.spacing.sm }}>
                        <View style={ styles.trainingMode }>
                            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{ item.name }</Text>
                            <View style={ styles.displayText }>
                                <Text>{ item.display_text }</Text>
                            </View>
                            <Text>Пройдено N раз</Text>
                            <View style={ styles.trainingButtons }>
                                <IconButton 
                                    icon="infinite"
                                    bgColor={ theme.colors.bgDark }
                                    color={ theme.colors.bgLight } 
                                    onPress={() => {}} />
                                <TouchableOpacity style={ styles.enterButton } onPress={() => navigation.navigate(modeRoutes[item.id as keyof typeof modeRoutes])}>
                                    <Text style={{ color: theme.colors.bgLight }}>Перейти</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
                ItemSeparatorComponent={() => (
                    <View style={{ height: theme.spacing.md }} />
                )}
                showsVerticalScrollIndicator={ false } />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.md
    },
    navMenu: {
        flexDirection: 'row-reverse',
        paddingRight: theme.spacing.lg
    },

    trainingMode: {
        alignItems: 'center',
        gap: theme.spacing.sm,

        borderRadius: 10,
        backgroundColor: theme.colors.bgLight,

        elevation: 5,

        padding: theme.spacing.sm
    },
    displayText: {
        justifyContent: 'center',
        alignItems: 'center',

        width: 300,
        height: 40,

        borderWidth: 1,
        borderColor: theme.colors.bgDark,
        borderStyle: 'solid',
        borderRadius: 10
    },
    enterButton: {
        flex: 3,
        justifyContent: 'center',
        alignItems: 'center',

        borderRadius: 10,

        backgroundColor: theme.colors.primary,

        padding: theme.spacing.md
    },
    trainingButtons: {
        width: 300,

        flexDirection: 'row',
        gap: theme.spacing.md, 
        alignItems: 'center'
    }
});