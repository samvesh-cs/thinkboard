import { useContext, useState } from "react"
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import { Toaster } from "react-hot-toast"
import NotesPage from "./pages/NotesPage.jsx";
import { NotesContext } from "./context/NotesContext.jsx";
import CreateNote from "./components/CreateNote.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";

export default function App() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [activeModal, setActiveModal] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  const { createNote, deleteNote } = useContext(NotesContext)

  function closeModel() {
    setActiveModal(null)
    setSelectedNote(null)
  }

  async function handleDelete() {
    await deleteNote(selectedNote._id)
    closeModel()
  }

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto min-h-0 min-w-0 bg-background p-3 md:px-8 py-4">

        <TopBar
          onNewNote={() => setActiveModal("create")}
        />

        <NotesPage
          onDelete={(note) => {
            setSelectedNote(note)
            setActiveModal("delete")
          }}
        />

      </main>

      <CreateNote
        isOpen={activeModal === "create"}
        onClose={closeModel}
        onSave={createNote}
      />

      <DeleteConfirmation
        isOpen={activeModal === "delete"}
        onCancel={closeModel}
        onConfirm={handleDelete}

      />
      <Toaster />

    </div>
  );
}
