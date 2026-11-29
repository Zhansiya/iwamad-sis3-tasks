import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { TasksProvider } from "../src/context/TasksContext";

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <TasksProvider>
                <Stack
                    screenOptions={{
                        headerTransparent: false,
                        headerLargeTitle: false,
                         headerTintColor: "#4f46e5",
                        headerStyle: {
                            backgroundColor: "#ffffff",
                        },
                    }}
                >
                    <Stack.Screen name="index" options={{ title: "Tasks" }} />
                    <Stack.Screen
                        name="new"
                        options={{
                            title: "New task",
                            presentation: "modal",
                            animation: "slide_from_bottom",
                        }}
                    />
                    <Stack.Screen name="tasks/[id]" options={{ title: "Task" }} />
                </Stack>
            </TasksProvider>
        </GestureHandlerRootView>
    );
}