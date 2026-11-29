import { createContext, useContext, useState, ReactNode } from "react";
import { Task, initialTasks } from "../data/tasks";

type TasksContextValue = {
    tasks: Task[];
    addTask: (title: string) => void;
    deleteTask: (id: number) => void;
    toggleTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);

    const addTask = (title: string) => {
        const newTask: Task = { id: Date.now(), title, done: false };
        setTasks((prev) => [...prev, newTask]);
    };

    const deleteTask = (id: number) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    };

    const toggleTask = (id: number) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        );
    };

    return (
        <TasksContext.Provider value={{ tasks, addTask, deleteTask, toggleTask  }}>
            {children}
        </TasksContext.Provider>
    );
}

export function useTasks() {
    const ctx = useContext(TasksContext);
    if (!ctx) {
        throw new Error("useTasks must be used inside TasksProvider");
    }
    return ctx;
}