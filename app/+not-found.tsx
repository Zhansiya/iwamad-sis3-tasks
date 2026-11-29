import { StyleSheet, Text, View } from "react-native";
import { Link, Stack } from "expo-router";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Oops" }} />
      <Text style={styles.title}>Page not found</Text>
      <Link href="/" style={styles.link}>
        Back to the task list
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f8",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  link: { fontSize: 16, color: "#4f46e5", paddingVertical: 12 },
});