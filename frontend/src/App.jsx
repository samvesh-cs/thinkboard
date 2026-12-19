
import { useState, useContext } from "react";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router";
import { NotesContext } from "./context/NotesContext.js";
import AppRoutes from "./routes/AppRoutes.jsx";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import CreateNote from "./components/CreateNote.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import NoteDetails from "./components/NoteDetails.jsx";
import EditNote from "./components/EditNote.jsx";

export default function App() {
  const location = useLocation();
  const [modalState, setModalState] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const [editOrigin, setEditOrigin] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const activeModal = modalState?.pathname === location.pathname
    ? modalState.type
    : null;


  const {
    deleteNote,
    permanentlyDeleteNote,
    emptyTrash,
  } = useContext(NotesContext);

  function openModal(type) {
    setModalState({
      type,
      pathname: location.pathname,
    });
  }

  function closeModal() {
    setModalState(null);
    setSelectedNote(null);
  }

  function onNewNote() {
    openModal("create");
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

    closeModal();
  }

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto min-h-0 min-w-0 bg-background p-3 md:px-8 py-4">
        <TopBar
          onNewNote={onNewNote}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {activeModal === "details" ? (
          <NoteDetails
            note={selectedNote}
            onBack={closeModal}
            onEdit={() => {
              setEditOrigin("details");
              openModal("edit");
            }}
            onFavoriteUpdate={setSelectedNote}
            onDelete={(note) => {
              setSelectedNote(note);
              openModal("delete");
            }}
          />
        ) : (
          <AppRoutes
            searchQuery={searchQuery}
            onNewNote={onNewNote}
            onOpen={(note) => {
              setSelectedNote(note);
              openModal("details");
            }}
            onEdit={(note) => {
              setSelectedNote(note);
              setEditOrigin("grid");
              openModal("edit");
            }}
            onDelete={(note) => {
              setSelectedNote(note);
              openModal("delete");
            }}
            onPermanentDelete={(note) => {
              setSelectedNote(note);
              openModal("permanent-delete");
            }}
            onEmptyTrash={() => {
              setSelectedNote(null);
              openModal("empty-trash");
            }}
          />
        )}
      </main>

      <CreateNote
        isOpen={activeModal === "create"}
        onClose={closeModal}
      />
      {activeModal === "edit" && (
        <EditNote
          isOpen={true}
          note={selectedNote}
          setSelectedNote={setSelectedNote}
          onClose={() => {
            if (editOrigin === "details") {
              openModal("details");
            } else {
              closeModal();
            }
          }}
        />
      )}

      <DeleteConfirmation
        isOpen={
          activeModal === "delete" ||
          activeModal === "permanent-delete" ||
          activeModal === "empty-trash"
        }
        onCancel={closeModal}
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
