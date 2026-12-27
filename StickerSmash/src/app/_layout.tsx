import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    headerTitle: "Home screen",
                    headerLeft: () => <></>,
                }}
            />
            <Stack.Screen
                name="about"
                options={{
                    headerTitle: "About screen",
                }}
            />
            <Stack.Screen
                name="+not-found"
                options={{
                    headerShown: false,
                }}
            />
        </Stack>
    );
}
