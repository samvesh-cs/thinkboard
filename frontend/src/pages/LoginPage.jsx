import { GoogleLogin } from "@react-oauth/google";
import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { googleLogin } from "../services/authService.js";
import { showError } from "../utils/toast.jsx";

export default function LoginPage() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const handleGoogleSuccess = async (credentialResponse) => {
    try {
        const response = await googleLogin(credentialResponse.credential);

        setUser(response.user);

        navigate("/app");
    } catch (error) {
        console.error("Login failed:", error);
        showError(
            error.response?.data?.message || "Google login failed. Please try again."
        );
    }
};

    return (
        <main className="min-h-screen bg-[#171717] text-white flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <Link to="/" className="text-[#3ECF8E] text-sm">
                    ← Back to home
                </Link>

                <div className="mt-10 rounded-xl border border-white/10 bg-[#252525] p-8">
                    <h1 className="text-3xl font-semibold">
                        Welcome to Thinkboard
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        Sign in to access your thoughts and notes.
                    </p>

                    <div className="mt-8 flex justify-center">
                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={() => {
                                console.log("Google login failed");
                            }}
                            theme="filled_black"
                            shape="rectangular"
                            size="large"
                            width="320"
                        />
                    </div>

                    <p className="mt-6 text-center text-xs text-gray-500">
                        By continuing, you agree to our terms and privacy policy.
                    </p>
                </div>
            </div>
        </main>
    );
}
