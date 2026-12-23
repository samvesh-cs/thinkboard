import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { registerUser } from "../services/authService.js";
import { showError } from "../utils/toast.jsx";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { checkAuth } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            const name = email.split("@")[0];

            await registerUser({
                name,
                email,
                password,
            });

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
                            Create an account
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Enter your email and password to get started.
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="mt-6 space-y-5">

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
                            <label
                                htmlFor="password"
                                className="text-sm font-medium"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    minLength={8}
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

                            <p className="text-xs text-muted-foreground">
                                Password must be at least 8 characters.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>

                    </form>

                    <div className="mt-6 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
