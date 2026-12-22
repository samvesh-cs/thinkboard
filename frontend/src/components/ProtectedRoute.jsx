import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import DotsLoader from "./DotsLoader.jsx";

export default function ProtectedRoute() {
    const { isAuthenticated, isAuthLoading } = useAuth();

    if (isAuthLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <DotsLoader message="Loading..." />
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
