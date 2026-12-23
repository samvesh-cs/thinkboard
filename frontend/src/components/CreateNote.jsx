import { useEffect, useState, useCallback } from "react";
import { X, Save, LoaderCircle } from "lucide-react";
import { showError } from "../utils/toast.jsx";
import { useNotes } from "../hooks/useNotes.js";

export default function CreateNote({ isOpen, onClose, }) {

    const { createNote } = useNotes();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);


    const handleClose = useCallback(() => {
        if (loading) return;

        setTitle("");
        setContent("");
        onClose();
    }, [loading, onClose]);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                handleClose();
            }
        }

        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, handleClose]);

    if (!isOpen) return null;

    async function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim() || !content.trim()) {
            showError("Please fill the title and content")
            return
        }
        setLoading(true)

        try {
            await createNote({
                title: title.trim(),
                content: content.trim(),
            });
            setTitle("");
            setContent("");
            onClose();
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error("Note creation failed:", error);
            }

            if (error.response?.status !== 429) {
                showError("Failed to create note");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-0 backdrop-blur-sm sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) {
                    handleClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-note-title"
                className="flex h-full w-full flex-col overflow-hidden bg-card text-foreground shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-xl sm:border sm:border-border"
            >
                {/* Header */}
                <div className="flex items-center justify-between  border-border border-b px-4 pb-2 pt-3 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div>
                            <h2
                                id="create-note-title"
                                className="text-lg font-semibold"
                            >
                                Create a new note
                            </h2>

                            <p className="text-xs text-muted-foreground sm:text-sm">
                                Capture your thoughts and ideas.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={loading}
                        aria-label="Close create note"
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-sidebar hover:text-foreground"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="flex-1 overflow-y-auto p-4 sm:p-6">

                        <div className="w-full border rounded-lg border-border bg-background px-3 py-3 text-sm outline-none transition-colors  focus:border-primary focus:ring-1 focus:ring-primary">

                            <div className="space-y-2">


                                <input
                                    id="note-title"
                                    type="text"
                                    name="note-title"
                                    autoComplete="off"
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    placeholder="Give your note a title..."
                                    maxLength={100}
                                    required
                                    autoFocus
                                    className="w-full border-b border-border bg-background px-3 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground "
                                />


                            </div>

                            <div className="flex min-h-0 flex-col gap-2">


                                <textarea
                                    id="note-content"
                                    value={content}
                                    name="note-content"
                                    autoComplete="off"
                                    onChange={(event) => setContent(event.target.value)}
                                    placeholder="Start writing your thoughts..."
                                    required
                                    maxLength={10000}
                                    className="min-h-48 w-full resize-y rounded-lg  bg-background px-3 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground sm:min-h-64"
                                />
                            </div>
                        </div>


                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t border-border p-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={loading}
                            className="w-full rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent sm:w-auto"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading || !title.trim() || !content.trim()}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {
                                loading ? <LoaderCircle className="animate-spin" /> : <Save size={17} />
                            }

                            {
                                loading ? "Creating Note" : "Save Note"
                            }

                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
