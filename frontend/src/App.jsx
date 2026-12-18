import { useState ,useEffect} from "react";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes.jsx";
import { useLocation } from "react-router";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

import CreateNote from "./components/CreateNote.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import NoteDetails from "./components/NoteDetails.jsx";
import EditNote from "./components/EditNote.jsx";

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  function closeModel() {
    setActiveModal(null);
    setSelectedNote(null);
  }
  function onNewNote() {
    setActiveModal("create")
  }

  const location = useLocation();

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
        isOpen={activeModal === "delete"}
        onCancel={closeModel}
        note={selectedNote}
      />
      <Toaster />
    </div>
  );
}
