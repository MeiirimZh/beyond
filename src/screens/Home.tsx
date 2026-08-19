import { useLayoutEffect } from "react";

import { StackScreenProps } from "@react-navigation/stack";
import { StackNavigatorParamList } from "../navigation/types";

import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { theme } from "../theme";

type props = StackScreenProps<StackNavigatorParamList, "Home">;

export default function Home({ navigation, route }: props) {
    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <View style={ styles.navMenu }> 
                    <TouchableOpacity style={ styles.headerButton }>
                        <Ionicons name="settings" size={ 24 } />
                    </TouchableOpacity>
                    <TouchableOpacity style={ styles.headerButton }>
                        <Ionicons name="bar-chart" size={ 24 } />
                    </TouchableOpacity>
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
    },
    headerButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50
    }
});