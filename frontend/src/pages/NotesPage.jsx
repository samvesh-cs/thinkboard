import { useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext.jsx";
import { StickyNote } from "lucide-react";
import NotesGrid from "../components/NotesGrid.jsx";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";

export default function NotesPage({ onDelete, onOpen, onEdit, onNewNote }) {
    const { fetchNotes } = useContext(NotesContext);
    const { notes, loading } = useContext(NotesContext);

    useEffect(() => {
        fetchNotes();
    }, []);

    if (loading) {
        return <DotsLoader message="Loading Notes..." />
    }

    if (!notes || notes.length === 0) {
        return (
            <EmptyState
                icon={StickyNote}
                title="No notes yet"
                description="Your workspace is empty. Create your first note to get started."
                actionLabel="Create your first note"
                onAction={onNewNote}
            />
        );
    }

    return (
        <NotesGrid
            notes={notes}
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
        />
    );
}
