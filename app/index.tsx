import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useTasks } from "../src/context/TasksContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <FlatList
      contentInsetAdjustmentBehavior="automatic"
        data={tasks}
        keyExtractor={(task) => String(task.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet. Add your first one!</Text>
        }
        renderItem={({ item }) => (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            layout={LinearTransition}
          >
            <ReanimatedSwipeable
              overshootRight={false}
              renderRightActions={() => (
                <Pressable
                  style={({ pressed }) => [
                    styles.deleteAction,
                    pressed && styles.deletePressed,
                  ]}
                  onPress={() => deleteTask(item.id)}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              )}
            >
              <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
                onPress={() => router.push(`/tasks/${item.id}`)}
              >
                <Text style={styles.rowTitle}>{item.title}</Text>
                {item.done && <Text style={styles.done}>Done</Text>}
              </Pressable>
            </ReanimatedSwipeable>
          </Animated.View>
        )}
      />

      <Text style={styles.hint}>Swipe a task to the left to delete it</Text>

      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}
        onPress={() => router.push("/new")}
      >
        <Text style={styles.addText}>+ New task</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f8", padding: 16 },
  list: { flexGrow: 1 },
  empty: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#666" },
  row: {
    minHeight: 56,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5ea",
  },
  rowPressed: { backgroundColor: "#e8e8f0" },
  rowTitle: { fontSize: 16, flexShrink: 1 },
  done: { color: "#2e7d32", fontWeight: "600" },
  deleteAction: {
    minHeight: 56,
    width: 90,
    backgroundColor: "#d32f2f",
    alignItems: "center",
    justifyContent: "center",
  },
  deletePressed: { backgroundColor: "#a82222" },
  deleteText: { color: "#fff", fontWeight: "600" },
  hint: { textAlign: "center", color: "#888", marginVertical: 8 },
  addButton: {
    minHeight: 48,
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addPressed: { backgroundColor: "#3730a3" },
  addText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});