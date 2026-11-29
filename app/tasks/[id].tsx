import { Pressable, StyleSheet, Text, View } from "react-native";
import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useTasks } from "../../src/context/TasksContext";

export default function TaskScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { tasks, deleteTask, toggleTask } = useTasks();
    const router = useRouter();


    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
        return (
            <View style={styles.container}>
                <Stack.Screen options={{ title: "Not found" }} />
                <Text style={styles.title}>Task not found</Text>
                <Link href="/" style={styles.link}>
                    Back to the list
                </Link>
            </View>
        );
    }

    const handleDelete = () => {
        router.back();
        deleteTask(task.id);
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: task.title }} />
            <Text style={styles.title}>{task.title}</Text>
            {task.notes ? <Text style={styles.notes}>{task.notes}</Text> : null}
            <Text style={styles.status}>{task.done ? "Done" : "Open"}</Text>

            <Pressable
                style={({ pressed }) => [styles.toggle, pressed && styles.togglePressed]}
                onPress={() => toggleTask(task.id)}
            >
                <Text style={styles.toggleText}>
                    {task.done ? "Mark as open" : "Mark as done"}
                </Text>
            </Pressable>

            <Pressable
                style={({ pressed }) => [styles.delete, pressed && styles.deletePressed]}
                onPress={handleDelete}
            >
                <Text style={styles.deleteText}>Delete task</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f4f4f8", padding: 16 },
    title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
    notes: { fontSize: 16, color: "#444", marginBottom: 8 },
    status: { fontSize: 14, color: "#666", marginBottom: 24 },
    link: { fontSize: 16, color: "#4f46e5", paddingVertical: 12 },
    delete: {
        minHeight: 48,
        backgroundColor: "#d32f2f",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    deletePressed: { backgroundColor: "#a82222" },
    deleteText: { color: "#fff", fontSize: 16, fontWeight: "600" },
    toggle: {
        minHeight: 48,
        backgroundColor: "#4f46e5",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    togglePressed: { backgroundColor: "#3730a3" },
    toggleText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});