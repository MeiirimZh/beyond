import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { theme } from "../../src/theme";

type Props = {
    icon: React.ComponentProps<typeof Ionicons>['name'],
    color?: string,
    onPress: () => void
};

export default function IconButton({ icon, color=theme.colors.text, onPress }: Props) {
    return (
        <TouchableOpacity style={ styles.main } onPress={ onPress }>
            <Ionicons name={ icon } color={ color } size={ 24 } />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    main: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50
    }
});