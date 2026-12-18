import { useEffect, useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext.jsx";
import { Trash2 } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";
import NotesGrid from "../components/NotesGrid.jsx";
import DeleteConfirmation from "../components/DeleteConfirmation.jsx";

export default function TrashPage() {
  const {
    trashNotes,
    trashLoading,
    fetchTrashNotes,
    restoreNote,
    permanentlyDeleteNote,
  } = useContext(NotesContext);

  const [noteToDelete, setNoteToDelete] = useState(null);

  useEffect(() => {
    fetchTrashNotes();
  }, []);

  function closeDeleteModal() {
    setNoteToDelete(null);
  }

  async function handlePermanentDelete() {
    if (!noteToDelete) return;

    await permanentlyDeleteNote(noteToDelete._id);
  }

  if (trashLoading) {
    return <DotsLoader message="Loading trash..." />;
  }

  if (!trashNotes || trashNotes.length === 0) {
    return (
      <EmptyState
        icon={Trash2}
        title="Trash is empty"
        description="Notes you delete will appear here. You can restore them or permanently delete them."
      />
    );
  }

  return (
    <>
      <NotesGrid
        notes={trashNotes}
        variant="trash"
        onRestore={restoreNote}
        onDelete={setNoteToDelete}
      />

      <DeleteConfirmation
        isOpen={Boolean(noteToDelete)}
        onCancel={closeDeleteModal}
        onConfirm={handlePermanentDelete}
        title="Delete Permanently?"
        description="This note will be permanently deleted and cannot be recovered. Are you sure?"
        confirmLabel="Delete Forever"
      />
    </>
  );
}
