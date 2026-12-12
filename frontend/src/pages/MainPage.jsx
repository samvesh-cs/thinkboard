import NoteCard from "../components/NoteCard"
import NotesGrid from "../components/NotesGrid"
import TopBar from "../components/TopBar"


export default function MainPage() {
  return (
    <main className="flex-1 bg-background p-8">
     <TopBar/>
    <NotesGrid/>

    </main>
  )
}
