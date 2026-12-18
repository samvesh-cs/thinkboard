
import { useEffect, useState } from "react";
import { X, Save, LoaderCircle } from "lucide-react";
import { showError } from "../utils/toast.jsx";
import { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

export default function EditNote({ isOpen, onClose, note, setSelectedNote }) {

    const { updateNote } = useContext(NotesContext);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    // fill the form whenever a note is selected
    useEffect(() => {
        if (isOpen && note) {
            setTitle(note.title || "");
            setContent(note.content || "");
        }
    }, [isOpen, note]);

    // Close the modal when Escape is pressed
    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape" && !loading) {
                onClose();
            }
        }

        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose, loading]);

    if (!isOpen || !note) return null;

    async function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim() || !content.trim()) {
            showError("Please fill the title and content");
            return;
        }

        setLoading(true);

        try {
            const updatedNote = await updateNote(note._id, {
                _id: note._id,
                title: title.trim(),
                content: content.trim(),
            });

            setSelectedNote(updatedNote);
            onClose();
        } catch (error) {
            console.error("Note update failed:", error);

            if (error.response?.status === 429) {
                showError("Too Many Requests. Try Again After Sometime");
            } else {
                showError("Failed To Update Note");
            }
        } finally {
            setLoading(false);
        }
    }

    function handleClose() {
        if (loading) return;

        setTitle("");
        setContent("");
        onClose();
    }

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-0 backdrop-blur-sm sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    handleClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-note-title"
                className="flex h-full w-full flex-col overflow-hidden bg-card text-foreground shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-xl sm:border sm:border-border"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border px-4 pb-2 pt-3 sm:px-6">
                    <div>
                        <h2
                            id="edit-note-title"
                            className="text-lg font-semibold"
                        >
                            Edit Note
                        </h2>

                        <p className="text-xs text-muted-foreground sm:text-sm">
                            Make changes to your existing note
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={loading}
                        aria-label="Close edit note"
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-sidebar hover:text-foreground disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                        <div className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm outline-none transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">

                            <input
                                id="edit-note-title-input"
                                type="text"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                placeholder="Title..."
                                maxLength={100}
                                required
                                autoFocus
                                className="w-full border-b border-border bg-background px-3 py-3 text-sm outline-none placeholder:text-muted-foreground"
                            />

                            <textarea
                                id="edit-note-content"
                                value={content}
                                onChange={(event) => setContent(event.target.value)}
                                placeholder="Start writing your thoughts..."
                                required
                                className="min-h-48 w-full resize-y rounded-lg bg-background px-3 py-3 text-sm leading-relaxed outline-none placeholder:text-muted-foreground sm:min-h-64"
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col-reverse gap-2 border-t border-border p-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={loading}
                            className="w-full rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-50 sm:w-auto"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading || !title.trim() || !content.trim()}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {loading ? (
                                <LoaderCircle className="animate-spin" />
                            ) : (
                                <Save size={17} />
                            )}

                            {loading ? "Updating Note" : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
