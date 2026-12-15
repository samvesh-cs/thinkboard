import { createContext, useState } from "react";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import { deleteNote } from "../services/notesService.js";

export const NotesContext = createContext(null)

export function NotesProvider({ children }) {
        const [notes, setNotes] = useState([])
        const [loading, setLoading] = useState(true)

        async function handleDeleteNote(id) {
                try {
                        await deleteNote(id)
                        setNotes((prevNotes) => prevNotes.filter(note => note._id !== id))
                        showSuccess("Note Deleted Successfully")

                } catch (error) {
                        console.log("Error in deleting the note: ", error);
                        showError("Failed to delete the note")

                }
        }

        const value = {
                notes,
                setNotes,
                loading,
                setLoading,
                handleDeleteNote
        }

        return (
                <NotesContext.Provider value={value}>
                        {children}
                </NotesContext.Provider>
        )
}