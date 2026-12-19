import { useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext.js";
import { StickyNote } from "lucide-react";
import NotesGrid from "../components/NotesGrid.jsx";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";

export default function NotesPage({ searchQuery, onDelete, onOpen, onEdit, onNewNote }) {
    const { fetchNotes } = useContext(NotesContext);
    const { notes, loading } = useContext(NotesContext);

    const query = searchQuery.trim().toLowerCase();
    const filteredNotes = notes.filter((note) => {

        return (
           (note.title || "").toLowerCase().includes(query) ||
            (note.content || "").toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    if (loading) {
        return <DotsLoader message="Loading Notes..." />
    }

    if (!notes || notes.length === 0) {
        return (
            <EmptyState
                icon={StickyNote}
                title="No notes yet"
                description="Your workspace is empty. Create your first note to get started."
                actionLabel="New Note"
                onAction={onNewNote}
            />
        );
    }
    if (filteredNotes.length === 0) {
    return (
        <EmptyState
            icon={StickyNote}
            title="No matching notes"
            description="Try searching with a different title or keyword."
        />
    );
}

    return (
        <NotesGrid
            notes={filteredNotes}
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
        />
    );
}
