import { useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext.js";
import { Trash2 } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";
import NotesGrid from "../components/NotesGrid.jsx";

export default function TrashPage({ searchQuery, onPermanentDelete, onEmptyTrash }) {
    const {
        trashNotes,
        trashLoading,
        fetchTrashNotes,
        restoreNote,
    } = useContext(NotesContext);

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
        <div className="space-y-3">
         
            <div className="flex items-center justify-between gap-3">
                <div>

                    <p className="text-base text-foreground ">
                        Notes in Trash are automatically deleted after 7 days
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {filteredNotes.length} deleted{" "}
                        {filteredNotes.length === 1 ? "note" : "notes"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onEmptyTrash}
                    className="flex items-center gap-2 rounded-lg border hover:border-red-400/20 border-border px-3 py-2 text-sm font-medium text-foreground hover:text-destructive transition hover:bg-destructive/10"
                >
                    <Trash2 size={16} />
                    Empty Trash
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
