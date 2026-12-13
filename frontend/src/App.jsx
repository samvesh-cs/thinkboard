import { useState, useEffect } from "react"
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import NotesGrid from "./components/NotesGrid";
import CreateNote from "./components/CreateNote"
import axios from "axios"
import { showSuccess, showError, showInfo } from "./utils/toast.jsx";
import toast, { Toaster } from "react-hot-toast"


export default function App() {

  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [isRateLimited, setIsRateLimited] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  async function handleSave(noteData) {
    console.log("New note:", noteData);

    try {
      await axios.post(
        "http://localhost:5000/api/notes",
        {
          title: noteData.title,
          content: noteData.content
        }
      )
      showSuccess("Note created successfully")
    } catch (error) {
      console.log("Error creating note:", error);
      showError("Failed to create note")

    }

  }

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/notes")
        console.log(response.data);
        setNotes(response.data.notes)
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
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-background p-3 md:p-8">

        <TopBar setIsCreateOpen={setIsCreateOpen} />

        <NotesGrid
          notes={notes}
          setNotes={setNotes}
          loading={loading}
          setLoading={setLoading} />

        {
          isRateLimited &&
          showInfo("You have too many requests in a short period. Try again in a few minutes.")
        }

        <Toaster />

        <CreateNote
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          onSave={handleSave}
        />

      </main>
    </div>
  );
}
