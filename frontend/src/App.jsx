import { useContext, useState } from "react";
import { Toaster } from "react-hot-toast";
import { NotesContext } from "./context/NotesContext.jsx";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

import NotesPage from "./pages/NotesPage.jsx";

import CreateNote from "./components/CreateNote.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import NoteDetails from "./components/NoteDetails.jsx";
import EditNote from "./components/EditNote.jsx";

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);


  const { createNote, deleteNote, updateNote } = useContext(NotesContext);

  function closeModel() {
    setActiveModal(null);
    setSelectedNote(null);
  }

  async function handleDelete() {
    await deleteNote(selectedNote._id);
    closeModel();
  }

  async function handleUpdate(noteData) {
    const updatedNote = await updateNote(noteData._id, noteData);

    setSelectedNote(updatedNote);
  }

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto min-h-0 min-w-0 bg-background p-3 md:px-8 py-4">
        <TopBar onNewNote={() => setActiveModal("create")} />

        {activeModal === "details" ? (
          <NoteDetails
            note={selectedNote}
            onBack={() => setActiveModal(null)}
            onEdit={() => setActiveModal("edit")}
            onDelete={(note) => {
              setSelectedNote(note);
              setActiveModal("delete");
            }}
          />
        ) : (
          <NotesPage
            onOpen={(note) => {
              setSelectedNote(note);
              setActiveModal("details");
            }}
            onEdit={(note) => {
              setSelectedNote(note);
              setActiveModal("edit");
            }}
            onDelete={(note) => {
              setSelectedNote(note);
              setActiveModal("delete");
            }}
          />
        )}
      </main>

      <CreateNote
        isOpen={activeModal === "create"}
        onClose={closeModel}
        onSave={createNote}
      />

      <EditNote
        isOpen={activeModal === "edit"}
        note={selectedNote}
        onClose={() => setActiveModal("details")}
        onSave={handleUpdate}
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
