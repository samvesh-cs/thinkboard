
import { Link } from "react-router";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">

           

            <h1 className="text-5xl font-bold text-foreground">
                404
            </h1>

            <h2 className="mt-3 text-xl font-semibold text-foreground">
                Page not found
            </h2>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                The page you're looking for doesn't exist or may have been moved.
            </p>

            <Link
                to="/"
                className="mt-6 flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
                <ArrowLeft size={17} />
                Back to Notes
            </Link>

        </div>
    );
}
