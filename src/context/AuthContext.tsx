import { createContext, useState, useEffect, type ReactNode } from "react";

interface AuthContextType {
    token: string | null;
    email: string | null;
    login: (token: string, email: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
    token: null,
    email: null,
    login: () => { },
    logout: () => { },
    isAuthenticated: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(
        localStorage.getItem("token")
    );
    const [email, setEmail] = useState<string | null>(
        localStorage.getItem("email")
    );

    const isAuthenticated = !!token;

    const login = (newToken: string, userEmail: string) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("email", userEmail);
        setToken(newToken);
        setEmail(userEmail);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        setToken(null);
        setEmail(null);
    };

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedEmail = localStorage.getItem("email");
        if (storedToken) setToken(storedToken);
        if (storedEmail) setEmail(storedEmail);
    }, []);

    return (
        <AuthContext.Provider value={{ token, email, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
}
