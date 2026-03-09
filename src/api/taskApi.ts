import axiosClient from "../utils/axiosClient";

export interface Task {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: string;
}

interface TaskListResponse {
    success: boolean;
    data: Task[];
}

interface TaskResponse {
    success: boolean;
    data: Task;
}

export const getTasksApi = async () => {
    const { data } = await axiosClient.get<TaskListResponse>("/tasks");
    return data.data;
};

export const createTaskApi = async (title: string, description: string) => {
    const { data } = await axiosClient.post<TaskResponse>("/tasks", {
        title,
        description,
    });
    return data.data;
};

export const updateTaskApi = async (
    id: string,
    updates: { title?: string; description?: string; completed?: boolean }
) => {
    const { data } = await axiosClient.patch<TaskResponse>(
        `/tasks/${id}`,
        updates
    );
    return data.data;
};

export const deleteTaskApi = async (id: string) => {
    await axiosClient.delete(`/tasks/${id}`);
};
