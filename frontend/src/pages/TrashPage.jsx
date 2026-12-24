import { useEffect } from "react";
import { Trash, Trash2 } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";
import NotesGrid from "../components/NotesGrid.jsx";
import { useNotes } from "../hooks/useNotes.js";

export default function TrashPage({ searchQuery, onPermanentDelete, onEmptyTrash }) {
    const {
        trashNotes,
        trashLoading,
        fetchTrashNotes,
        restoreNote,
    } = useNotes()

    const query = searchQuery.trim().toLowerCase();
    const filteredNotes = trashNotes.filter((note) => {

        return (
            (note.title || "").toLowerCase().includes(query) ||
            (note.content || "").toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        fetchTrashNotes();
    }, [fetchTrashNotes]);

    if (trashLoading) {
        return <DotsLoader message="Loading trash..." />;
    }

    if (!trashNotes || trashNotes.length === 0) {
        return (
            <EmptyState
                icon={Trash2}
                title="Trash is empty"
                description="Notes you delete will appear here. You can restore them or permanently delete them."
            />
        );
    }
    if (filteredNotes.length === 0) {
        return (
            <EmptyState
                icon={Trash2}
                title="No matching notes"
                description="Try searching with a different title or keyword."
            />
        );
    }

    return (
        <div className="space-y-4 sm:space-y-6">
            <div className="px-4 sm:px-4 lg:px-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="space-y-0.5">
                    <p className="text-sm sm:text-base text-foreground leading-snug">
                        Notes in Trash are automatically deleted after 7 days
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                        {filteredNotes.length} deleted{" "}
                        {filteredNotes.length === 1 ? "note" : "notes"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onEmptyTrash}
                    className="inline-flex rounded-md w-full sm:w-auto shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border px-3 py-2 sm:px-4 text-xs sm:text-sm font-medium text-foreground transition hover:border-red-400/20 hover:bg-destructive/10 hover:text-destructive"
                >
                    <Trash2 className="size-3.5 sm:size-4 shrink-0" />
                    <span>Clear Trash</span>
                </button>
            </div>

            <NotesGrid
                notes={filteredNotes}
                variant="trash"
                onRestore={restoreNote}
                onDelete={onPermanentDelete}
            />
        </div>

    );
}
