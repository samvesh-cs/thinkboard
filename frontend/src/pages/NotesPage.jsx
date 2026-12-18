import { useEffect, useContext } from "react";
import NotesGrid from "../components/NotesGrid.jsx";
import { NotesContext } from "../context/NotesContext.jsx";
import SkeletonLoader from "../components/SkeletonLoader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { StickyNote } from "lucide-react";

export default function NotesPage({ onDelete, onOpen, onEdit, onNewNote }) {
    const { fetchNotes } = useContext(NotesContext);
    const { notes, loading } = useContext(NotesContext);

    useEffect(() => {
        fetchNotes();
    }, []);

    if (loading) {
        return <SkeletonLoader variant="notes-grid" />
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
