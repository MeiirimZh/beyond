import { Text, StyleSheet } from "react-native";

type Props = {
    expression: string
};

export default function SimpleExpression({ expression }: Props) {
    return (
        <Text style={ styles.text }>{ expression }</Text>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 40
    }
});