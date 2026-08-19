import { useLayoutEffect } from "react";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, StyleSheet } from "react-native";
import IconButton from "../../components/buttons/IconButton";

import { theme } from "../theme";

type Props = StackScreenProps<StackNavigatorParamList, "Home">;

export default function Home({ navigation, route }: Props) {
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
        <View>
            <Text>Home</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    navMenu: {
        flexDirection: 'row-reverse',
        paddingRight: theme.spacing.lg
    }
});