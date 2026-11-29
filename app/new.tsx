import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useTasks } from "../src/context/TasksContext";

export default function NewTaskScreen() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const { addTask } = useTasks();
  const router = useRouter();

  const save = () => {
    if (title.trim() === "") {
      setError("Title is required");
      return;
    }
    addTask(title.trim());
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (error) setError("");
        }}
        placeholder="What needs to be done?"
        returnKeyType="done"
        onSubmitEditing={save}
        autoFocus
      />
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={save}
      >
        <Text style={styles.buttonText}>Save task</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f8", padding: 16 },
  label: { fontSize: 14, color: "#444", marginBottom: 6 },
  input: {
    minHeight: 48,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d0d0d8",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  error: { color: "#d32f2f", marginTop: 8 },
  button: {
    minHeight: 48,
    marginTop: 16,
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: { backgroundColor: "#3730a3" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});