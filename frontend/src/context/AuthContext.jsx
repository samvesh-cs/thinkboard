import { useEffect, useState } from "react";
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
        await logoutUser();
        setUser(null);
    };

    useEffect(() => {
        let isMounted = true;

        const verifyUser = async () => {
            try {
                const response = await getCurrentUser();

                if (isMounted) {
                    setUser(response.user);
                }
            } catch {
                if (isMounted) {
                    setUser(null);
                }
            } finally {
                if (isMounted) {
                    setIsAuthLoading(false);
                }
            }
        };

        verifyUser();

        return () => {
            isMounted = false;
        };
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
