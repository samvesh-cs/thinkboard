import NoteCard from "./NoteCard";
import { useContext } from "react";
import { NotesContext } from "../context/NotesContext.js";

export default function NotesGrid({
  notes,
  onDelete,
  onOpen,
  onEdit,
  onRestore,
  variant = "default",
}) {
  const { toggleFavorite } = useContext(NotesContext);

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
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
