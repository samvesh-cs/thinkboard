import { useState, useEffect } from "react"
import NotesGrid from "../components/NotesGrid"
import TopBar from "../components/TopBar"
import Toast from "../components/Toast"
import axios from "axios"
import toast from "react-hot-toast"


export default function MainPage() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [isRateLimited, setIsRateLimited] = useState(false)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/notes")
        console.log(response.data);
        setNotes(response.data.notes)
      } catch (error) {
        console.error("Notes Fetch Error", error);
        toast.error("Failed to load notes")
      }
      finally {
        setLoading(false)
      }
    }
    fetchNotes()
  }, [])
  return (
    <main className="flex-1 bg-background p-3 md:p-8">
      <TopBar />
      <NotesGrid 
      notes={notes}
      setNotes={setNotes}
      loading={loading} 
      setLoading={setLoading} />
      {isRateLimited && (
        <Toast
          message="Rate Limit Reached"
          description="You have too many requests in a short period. Try again in a few minutes."
          onClose={() => setIsRateLimited(false)}
        />
      )}

    </main>
  )
}
