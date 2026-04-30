import React, { useState } from "react";
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Pressable,
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([
    { key: "1", description: "Finish homework", completed: false },
    { key: "2", description: "Walk the dog", completed: true },
    { key: "3", description: "Study React Native", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const toggleTask = (key) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.key === key
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const addTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      key: Date.now().toString(),
      description: newTask,
      completed: false,
    };

    setTasks((prev) => [newItem, ...prev]);
    setNewTask("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      {/* Checkbox replacement (stable on web + mobile) */}
      <Pressable onPress={() => toggleTask(item.key)} style={styles.checkbox}>
        <Text style={styles.checkboxText}>
          {item.completed ? "☑️" : "⬜️"}
        </Text>
      </Pressable>

      <Text
        style={[
          styles.taskText,
          item.completed && styles.completedText,
        ]}
      >
        {item.description}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      {/* List */}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 6,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  checkbox: {
    marginRight: 10,
  },
  checkboxText: {
    fontSize: 20,
  },
  taskText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});