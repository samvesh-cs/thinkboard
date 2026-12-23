import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { loginUser } from "../services/authService.js";
import { showError } from "../utils/toast.jsx";

export default function LoginPage() {
    const navigate = useNavigate();
    const { checkAuth } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            await loginUser({ email, password });
            await checkAuth();

            navigate("/app");
        } catch (error) {
            if (error.response?.status !== 429) {
                showError(
                    error.response?.data?.message ||
                    "Something went wrong. Please try again."
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-100">

                <div className="mb-8 text-center">
                    <Link
                        to="/"
                        className="text-xl font-semibold tracking-tight"
                    >
                        Thinkboard<span className="text-primary">.</span>
                    </Link>
                </div>

                <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">

                    <div className="space-y-1.5">
                        <h1 className="text-xl font-semibold tracking-tight">
                            Login to your account
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Enter your email below to login to your account.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="mt-6 space-y-5">

                        <div className="space-y-2">
                            <label
                                htmlFor="email"
                                className="text-sm font-medium"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="m@example.com"
                                autoComplete="email"
                                required
                                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="text-sm font-medium"
                                >
                                    Password
                                </label>


                            </div>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={16} />
                                    ) : (
                                        <Eye size={16} />
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <div className="mt-6 text-center text-sm text-muted-foreground">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                        >
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
