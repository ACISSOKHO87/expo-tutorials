import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#ffd33d",
                tabBarInactiveTintColor: "gray",
                headerStyle: {
                    backgroundColor: "#25292E",
                },
                headerShadowVisible: false,
                headerTintColor: "#fff",
                tabBarStyle: {
                    backgroundColor: "#25292E",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerTitle: "Home screen",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? "home-sharp" : "home-outline"}
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    title: "About",
                    headerTitle: "About screen",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? "information-circle-sharp"
                                    : "information-circle-outline"
                            }
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
