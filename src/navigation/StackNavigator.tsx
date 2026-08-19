import { StackNavigatorParamList } from "./types";

import { createStackNavigator } from "@react-navigation/stack";
import Home from "../screens/Home";
import Settings from "../screens/Settings";
import Progress from "../screens/Progress";
import Mode from "../screens/Mode";

const Stack = createStackNavigator<StackNavigatorParamList>();

export default function StackNavigator() {
    return (
        <Stack.Navigator screenOptions={{
            headerStyle: {
                height: 100
            }
        }}>
            <Stack.Screen name="Home" component={ Home } options={{ title: 'Beyond' }} />
            <Stack.Screen name="Settings" component={ Settings } />
            <Stack.Screen name="Progress" component={ Progress } />
            <Stack.Screen name="Mode" component={ Mode } />
        </Stack.Navigator>
    )
}