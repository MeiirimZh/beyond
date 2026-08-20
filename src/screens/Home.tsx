import { useLayoutEffect } from "react";
import useTrainingModes from "../hooks/useTrainingModes";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import IconButton from "../../components/buttons/IconButton";

import { theme } from "../theme";

type Props = StackScreenProps<StackNavigatorParamList, "Home">;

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
                        <TouchableOpacity style={ styles.trainingMode }>
                            <Text style={{ fontSize: 18 }}>{ item.name }</Text>
                            <View style={ styles.displayText }>
                                <Text>{ item.display_text }</Text>
                            </View>
                            <Text>Пройдено N раз</Text>
                            <View>
                                <IconButton icon="infinite" onPress={() => {}} />
                            </View>
                        </TouchableOpacity>
                    </View>
                )}
                ItemSeparatorComponent={() => (
                    <View style={{ height: theme.spacing.md }} />
                )} />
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
    }
});