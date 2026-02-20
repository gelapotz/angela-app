import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
    return (
        <View
            style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
            }}
        >
            <Text>Home Screen</Text>
            <Link href="/details">Go to Details</Link>
        </View>
    );
}
