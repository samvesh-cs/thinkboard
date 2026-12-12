import { Star, Calendar, Ellipsis } from "lucide-react"

export default function NoteCard() {
    return (
        <div className="bg-card text-foreground min-w-0 min-h-0 rounded-xl px-4 py-3 border overflow-hidden border-border flex flex-col justify-center">
            <div className="flex justify-between items-center text-white font-semibold text-xl">
                Project Ideas
                <Star
                    size={20}
                    className="fill-amber-400 text-amber-400" />
            </div>


            <p className="line-clamp-2 mt-1 mb-8 text-sm w-75 text-muted-foreground">
                A list of project ideas to build this year. A list of project ideas to build this year. A list of project ideas to build this year
            </p>

            <div className="flex justify-between items-center">
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar size={18} /> Dec 11, 2026 11:24 PM
                </p>

                <Ellipsis size={20} />

            </div>

        </div>
    )
}
