import { useState, useEffect, useContext } from "react"
import NotesGrid from "../components/NotesGrid.jsx";
import CreateNote from "../components/CreateNote.jsx"
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import { NotesContext } from "../context/NotesContext.jsx";

export default function NotesPage({ onDelete }) {

    const { fetchNotes, handleDeleteNote } = useContext(NotesContext);
    const { notes, setNotes, loading, setLoading } = useContext(NotesContext)
    

    


    useEffect(() => {
        fetchNotes()
    }, [])

    async function handleDelete() {
        try {
            setIsDeleting(true);
            await handleDeleteNote(data._id);
            setIsDeleteOpen(false);
        } catch (error) {
            console.error("Failed to delete note:", error);
        } finally {
            setIsDeleting(false);
        }
    }


    return (
        <div>

            <NotesGrid
            notes={notes}
            loading={loading}
            onDelete={onDelete}
                        />


           
        </div>
    )
}
