import NoteCard from "./NoteCard";
import { LoaderCircle } from "lucide-react";
import { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

export default function NotesGrid({ onDelete, onOpen, onEdit }) {
  const { notes, loading } = useContext(NotesContext);

  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="text-muted-foreground">
            <LoaderCircle className="animate-spin" />
            Loading notes...
          </span>
        </div>
      </div>
    );
  }

  if (!notes || notes.length === 0) {
    return (
      <div className="flex min-h-60 flex-col items-center justify-center px-4 text-center">
        <h2 className="text-xl font-semibold text-green-400">No notes found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your first note to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
      {notes.map((note) => (
        <div key={note._id} className="mb-4 break-inside-avoid">
          
          <NoteCard
            data={note}
            onDelete={onDelete}
            onOpen={onOpen}
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  );
}
