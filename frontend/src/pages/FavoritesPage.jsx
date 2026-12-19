
import { useContext, useEffect } from "react";
import { NotesContext } from "../context/NotesContext.js";
import NotesGrid from "../components/NotesGrid";
import { Star } from "lucide-react";
import EmptyState from "../components/EmptyState";
import DotsLoader from "../components/DotsLoader";

export default function FavoritesPage({searchQuery, onDelete, onOpen, onEdit }) {
    const { favoriteNotes, fetchFavoriteNotes, favoritesLoading } = useContext(NotesContext);

    const query = searchQuery.trim().toLowerCase();
    const filteredNotes = favoriteNotes.filter((note) => {

        return (
            (note.title || "").toLowerCase().includes(query) ||
            (note.content || "").toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        fetchFavoriteNotes();
    }, [fetchFavoriteNotes]);

    if (favoritesLoading) {
        return <DotsLoader message="Loading favorites..." />

    }
    if (!favoriteNotes || favoriteNotes.length === 0) {
        return <EmptyState
            icon={Star}
            title="No favorite notes yet"
            description="Star your important notes to find them here."
        />
    }
    if (filteredNotes.length === 0) {
    return (
        <EmptyState
            icon={Star}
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
