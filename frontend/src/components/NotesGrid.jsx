import NoteCard from "./NoteCard";

export default function NotesGrid({ notes, loading }) {
  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span className="text-muted-foreground">Loading notes...</span>
        </div>
      </div>
    );
  }

  if (!notes || notes.length === 0) {
    return (
      <div className="flex min-h-60 flex-col items-center justify-center px-4 text-center">
        <h2 className="text-lg font-semibold text-foreground">
          No notes found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your first note to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard key={note._id} data={note} />
      ))}
    </div>
  );
}
