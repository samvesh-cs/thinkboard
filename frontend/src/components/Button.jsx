import { Plus } from "lucide-react";

export default function Button({ onNewNote }) {
    return (
        <button
            type="button"
            onClick={onNewNote}
            className="inline-flex cursor-pointer rounded-md shrink-0 items-center justify-center gap-1.5 border bg-primary border-primary text-background hover:text-primary hover:bg-background px-3 py-2.5 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
        >
            <Plus className="h-4 w-4 shrink-0 sm:h-4.5 sm:w-4.5" />
            <span className="whitespace-nowrap">New Note</span>
        </button>
    );
}
