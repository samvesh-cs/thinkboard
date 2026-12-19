import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
                    <AlertTriangle
                        size={48}
                        className="mb-5 text-destructive"
                    />

                    <h1 className="text-2xl font-bold text-foreground">
                        Something went wrong
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        An unexpected error occurred. Please try again.
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-6 flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                        <RefreshCw size={17} />
                        Reload application
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
