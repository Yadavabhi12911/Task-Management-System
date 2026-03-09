import { useState, useEffect, useCallback } from "react";
import {
    type Task,
    getTasksApi,
    createTaskApi,
    updateTaskApi,
    deleteTaskApi,
} from "../api/taskApi";

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getTasksApi();
            setTasks(data);
            setError(null);
        } catch {
            setError("Failed to fetch tasks");
        } finally {
            setLoading(false);
        }
    }, []);

    const addTask = async (title: string, description: string) => {
        const task = await createTaskApi(title, description);
        setTasks((prev) => [task, ...prev]);
    };

    const toggleComplete = async (id: string, completed: boolean) => {
        const updated = await updateTaskApi(id, { completed: !completed });
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    };

    const removeTask = async (id: string) => {
        await deleteTaskApi(id);
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return { tasks, loading, error, addTask, toggleComplete, removeTask };
}
