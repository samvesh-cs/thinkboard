
import { useContext, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";
import NotesGrid from "../components/NotesGrid";
import SkeletonLoader from "../components/SkeletonLoader";
import EmptyState from "../components/EmptyState";
import { Star } from "lucide-react";

export default function FavoritesPage({ onDelete, onOpen, onEdit }) {
    const { favoriteNotes, fetchFavoriteNotes, favoritesLoading } = useContext(NotesContext);

    useEffect(() => {
        fetchFavoriteNotes();
    }, []);

    if (favoritesLoading) {
        return <SkeletonLoader variant="notes-grid" />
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
