import { useLayoutEffect } from "react";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, StyleSheet } from "react-native";
import TrainingProgressMenu from "../../components/menus/TrainingProgressMenu";

import { theme } from "../theme";

type Props = StackScreenProps<StackNavigatorParamList, "Training">;

export default function Training({ navigation, route }: Props) {
    const mode = route.params.mode;
    const template = route.params.template;

    useLayoutEffect(() => {
        navigation.setOptions({
            title: template.name
        })
    }, []);

    return (
        <View style={ styles.container }>
            <TrainingProgressMenu total={ template.tasksCount } completed={ 5 } />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.md
    }
});