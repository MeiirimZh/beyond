import useProblems from "../hooks/useProblems";

import { View, FlatList, Text } from "react-native";

import { theme } from "../theme";

export default function TrainingResults() {
    const { problems } = useProblems();

    return (
        <View>
            <FlatList
            data={ problems }
            renderItem={({ item }) => (
                <View>
                    <Text>{ item.id }</Text>
                    <Text>{ item.expression }</Text>
                    <Text>{ item.seconds_taken }</Text>
                </View>
            )}
            ItemSeparatorComponent={() => (
                <View style={{ height: theme.spacing.md }} />
            )} />
        </View>
    )
}