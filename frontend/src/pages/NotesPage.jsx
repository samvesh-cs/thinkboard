import { useState, useEffect } from "react"
import NotesGrid from "../components/NotesGrid.jsx";
import CreateNote from "../components/CreateNote.jsx"
import axios from "axios"
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import { createNotes, getNotes } from "../services/notesService.js";

export default function NotesPage({ isCreateOpen, setIsCreateOpen }) {

    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)
    const [isRateLimited, setIsRateLimited] = useState(false)

    async function handleSave(noteData) {
        console.log("New note:", noteData);
        try {
            const response = await createNotes(noteData)
            setNotes((prevNotes) => [response, ...prevNotes])

            showSuccess("Note created successfully")
        } catch (error) {
            console.log("Error creating note:", error);
            showError("Failed to create note")
        }
    }

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await getNotes()
                setNotes(response)
            } catch (error) {
                console.error("Notes Fetch Error", error);
                showError("Failed to load notes")
            }
            finally {
                setLoading(false)
            }
        }
        fetchNotes()
    }, [])

    return (
        <div>
            <NotesGrid
                notes={notes}
                setNotes={setNotes}
                loading={loading}
                setLoading={setLoading} />

            {
                isRateLimited &&
                showInfo("You have too many requests in a short period. Try again in a few minutes.")
            }


            <CreateNote
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSave={handleSave}
            />
        </div>
    )
}
