import NoteCard from "./NoteCard";

export default function NotesGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            <NoteCard />
            <NoteCard />
            <NoteCard />
            <NoteCard />
            <NoteCard />

        </div>
    )
}
