import axiosClient from "../utils/axiosClient";

interface AuthResponse {
    success: boolean;
    data: {
        user: { id: string; email: string };
        token: string;
    };
}

export const registerApi = async (email: string, password: string) => {
    const { data } = await axiosClient.post<AuthResponse>("/auth/register", {
        email,
        password,
    });
    return data.data;
};

export const loginApi = async (email: string, password: string) => {
    const { data } = await axiosClient.post<AuthResponse>("/auth/login", {
        email,
        password,
    });
    return data.data;
};
