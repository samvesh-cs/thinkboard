import { useEffect, useContext } from "react";
import NotesGrid from "../components/NotesGrid.jsx";
import { NotesContext } from "../context/NotesContext.jsx";

export default function NotesPage({ onDelete, onOpen, onEdit }) {
    const { fetchNotes } = useContext(NotesContext);

    useEffect(() => {
        fetchNotes();
    }, []);

    return (
        <NotesGrid
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
        />
    );
}
