import { useNotes } from "../hooks/useNotes.js";
import NoteCard from "./NoteCard";

export default function NotesGrid({
  notes,
  onDelete,
  onOpen,
  onEdit,
  onRestore,
  variant = "default",
}) {
  const { toggleFavorite } = useNotes();

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 px-4 sm:px-4 lg:px-6">
      {notes.map((note) => (
        <div key={note._id} className="mb-4 break-inside-avoid">
          <NoteCard
            data={note}
            variant={variant}
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
            onRestore={onRestore}
            onToggleFavorite={toggleFavorite}
          />
        </div>
      ))}
    </div>
  );

}
