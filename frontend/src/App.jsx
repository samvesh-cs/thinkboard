
import { useState, useEffect, useContext } from "react";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router";
import { NotesContext } from "./context/NotesContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import CreateNote from "./components/CreateNote.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import NoteDetails from "./components/NoteDetails.jsx";
import EditNote from "./components/EditNote.jsx";

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const {
    deleteNote,
    permanentlyDeleteNote,
    emptyTrash,
  } = useContext(NotesContext);

  const location = useLocation();

  function closeModel() {
    setActiveModal(null);
    setSelectedNote(null);
  }

  function onNewNote() {
    setActiveModal("create");
  }

  async function handleConfirmDelete() {
    if (activeModal === "empty-trash") {
      await emptyTrash();
    } else if (activeModal === "permanent-delete") {
      if (!selectedNote) return;
      await permanentlyDeleteNote(selectedNote._id);
    } else if (activeModal === "delete") {
      if (!selectedNote) return;
      await deleteNote(selectedNote._id);
    }

    closeModel();
  }

  useEffect(() => {
    closeModel();
  }, [location.pathname]);

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto min-h-0 min-w-0 bg-background p-3 md:px-8 py-4">
        <TopBar onNewNote={onNewNote} />

        {activeModal === "details" ? (
          <NoteDetails
            note={selectedNote}
            onBack={() => setActiveModal(null)}
            onEdit={() => setActiveModal("edit")}
            onFavoriteUpdate={setSelectedNote}
            onDelete={(note) => {
              setSelectedNote(note);
              setActiveModal("delete");
            }}
          />
        ) : (
          <AppRoutes
            onNewNote={onNewNote}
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
            onPermanentDelete={(note) => {
              setSelectedNote(note);
              setActiveModal("permanent-delete");
            }}
            onEmptyTrash={() => {
              setSelectedNote(null);
              setActiveModal("empty-trash");
            }}
          />
        )}
      </main>

      <CreateNote
        isOpen={activeModal === "create"}
        onClose={closeModel}
      />

      <EditNote
        isOpen={activeModal === "edit"}
        note={selectedNote}
        setSelectedNote={setSelectedNote}
        onClose={() => setActiveModal("details")}
      />

      <DeleteConfirmation
        isOpen={
          activeModal === "delete" ||
          activeModal === "permanent-delete" ||
          activeModal === "empty-trash"
        }
        onCancel={closeModel}
        onConfirm={handleConfirmDelete}
        title={
          activeModal === "empty-trash"
            ? "Empty Trash?"
            : activeModal === "permanent-delete"
              ? "Delete Permanently?"
              : "Delete Note?"
        }
        description={
          activeModal === "empty-trash"
            ? "All trashed notes will be permanently deleted. This action cannot be undone."
            : activeModal === "permanent-delete"
              ? "This note will be permanently deleted and cannot be recovered."
              : "This note will be moved to Trash, where you can restore it later."
        }
        confirmLabel={
          activeModal === "empty-trash"
            ? "Empty Trash"
            : activeModal === "permanent-delete"
              ? "Delete Forever"
              : "Delete"
        }
      />

      <Toaster />
    </div>
  );
}
