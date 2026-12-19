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
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          data={note}
          variant={variant}
          onDelete={onDelete}
          onOpen={onOpen}
          onEdit={onEdit}
          onRestore={onRestore}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
