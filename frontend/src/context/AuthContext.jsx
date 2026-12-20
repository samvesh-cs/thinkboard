import {  useEffect, useState } from "react";
import { getCurrentUser, logoutUser } from "../services/authService.js";
import { AuthContext } from "./AuthContext.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const response = await getCurrentUser();
            setUser(response.user);
        } catch {
            setUser(null);
        } finally {
            setIsAuthLoading(false);
        }
    };

    const logout = async () => {
        try {
            await logoutUser();
        } finally {
            setUser(null);
        }
    };

    useEffect(() => {
        async function initializeAuth() {
            try {
                const response = await getCurrentUser();
                setUser(response.user);
            } catch {
                setUser(null);
            } finally {
                setIsAuthLoading(false);
            }
        }

        initializeAuth();
    }, []);

    const isAuthenticated = Boolean(user);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                isAuthLoading,
                isAuthenticated,
                checkAuth,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
