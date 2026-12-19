import { useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext.js";
import { Trash2 } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";
import NotesGrid from "../components/NotesGrid.jsx";

export default function TrashPage({ onPermanentDelete, onEmptyTrash }) {
    const {
        trashNotes,
        trashLoading,
        fetchTrashNotes,
        restoreNote,
    } = useContext(NotesContext);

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

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold text-foreground">
                        Trash
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {trashNotes.length} deleted{" "}
                        {trashNotes.length === 1 ? "note" : "notes"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onEmptyTrash}
                    className="flex items-center gap-2 rounded-lg border border-red-400/20 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-400/10"
                >
                    <Trash2 size={16} />
                    Empty Trash
                </button>
            </div>

            <NotesGrid
                notes={trashNotes}
                variant="trash"
                onRestore={restoreNote}
                onDelete={onPermanentDelete}
            />
        </div>
    );
}
