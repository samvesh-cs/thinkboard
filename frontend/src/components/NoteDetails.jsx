import { ArrowLeft, Pencil, Trash2, Calendar, Star } from "lucide-react";
import { useContext } from "react";
import { NotesContext } from "../context/NotesContext.js";
export default function NoteDetails({
    note,
    onBack,
    onEdit,
    onDelete,
    onFavoriteUpdate
}) {

    const { toggleFavorite } = useContext(NotesContext);

    if (!note) return null;

    const formattedDate = note.createdAt
        ? new Date(note.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Date unavailable";

    return (
        <div className="mx-auto w-full max-w-4xl">

            {/* Navigation */}
            <div className="mb-6 flex items-center justify-between gap-3">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground duration-200 transition-colors hover:text-foreground"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onEdit(note)}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10 text-primary"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(note)}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-400/10"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>
            </div>

            {/* Note Details */}
            <article className="overflow-hidden rounded-xl border border-border bg-card">

                {/* Note Header */}
                <div className="border-b border-border p-5 sm:p-7">

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                            <Calendar size={15} />
                            <span>{formattedDate}</span>
                        </div>


                        <button
                            type="button"
                            onClick={async () => {
                                try {
                                    const updatedNote = await toggleFavorite(note._id);
                                    onFavoriteUpdate(updatedNote);
                                } catch (error) {
                                    // error already handled by NotesContext
                                }
                            }}
                            aria-label={
                                note.isFavorite
                                    ? "Remove from favourites"
                                    : "Add to favourites"
                            }
                            className="shrink-0 rounded-md p-1 text-muted-foreground transition hover:text-amber-400 active:scale-95"
                        >
                            <Star
                                size={20}

                                className={`cursor-pointer transition-colors ${note.isFavorite
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground"
                                    }`}

                            />
                        </button>
                    </div>

                    <h1 className="wrap-break-words text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                        {note.title}
                    </h1>
                </div>

                {/* Note Content */}
                <div className="min-h-64 p-5 sm:p-7">
                    <p className="whitespace-pre-wrap wrap-break-words text-sm leading-6 text-muted-foreground sm:text-base">
                        {note.content}
                    </p>
                </div>

            </article>
        </div>
    );
}
