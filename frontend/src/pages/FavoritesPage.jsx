
import { useContext, useEffect } from "react";
import { NotesContext } from "../context/NotesContext.js";
import NotesGrid from "../components/NotesGrid";
import { Star } from "lucide-react";
import EmptyState from "../components/EmptyState";
import DotsLoader from "../components/DotsLoader";

export default function FavoritesPage({ onDelete, onOpen, onEdit }) {
    const { favoriteNotes, fetchFavoriteNotes, favoritesLoading } = useContext(NotesContext);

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

    return (
        <NotesGrid
            notes={favoriteNotes}
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
        />
    );
}
