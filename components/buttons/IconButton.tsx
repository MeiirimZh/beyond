import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { theme } from "../../src/theme";

type Props = {
    icon: React.ComponentProps<typeof Ionicons>['name'],
    color?: string,
    bgColor?: string,
    onPress: () => void
};

export default function IconButton({ icon, color=theme.colors.text, bgColor=theme.colors.bgLight, onPress }: Props) {
    return (
        <TouchableOpacity style={[ 
            styles.main,
            { backgroundColor: bgColor }
             ]} onPress={ onPress }>
            <Ionicons name={ icon } color={ color } size={ 24 } />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    main: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50,
        borderRadius: 25
    }
});