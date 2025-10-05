import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
    anchor: "(tabs)",
};

export default function RootLayout() {
    const colorScheme = useColorScheme();

    return (
        <ThemeProvider
            value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="notifications"
                    options={{
                        presentation: "modal",
                        title: "Notificaciones",
                        headerStyle: {
                            backgroundColor: "#00C853",
                        },
                        headerTintColor: "#fff",
                    }}
                />
                <Stack.Screen
                    name="premium"
                    options={{
                        presentation: "modal",
                        title: "Planes Premium",
                        headerStyle: {
                            backgroundColor: "#00C853",
                        },
                        headerTintColor: "#fff",
                    }}
                />
                <Stack.Screen
                    name="about"
                    options={{
                        presentation: "modal",
                        title: "Acerca de",
                        headerStyle: {
                            backgroundColor: "#00C853",
                        },
                        headerTintColor: "#fff",
                    }}
                />
                <Stack.Screen
                    name="modal"
                    options={{ presentation: "modal", title: "Modal" }}
                />
            </Stack>
            <StatusBar style="auto" />
        </ThemeProvider>
    );
}
