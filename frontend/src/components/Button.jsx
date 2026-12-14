import { Plus } from "lucide-react"
export default function Button({ setIsCreateOpen }) {
    return (
        <button
            type="button"
            onClick={() => {
                setIsCreateOpen(true)
            }}
            className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-4 sm:py-2.5"
        >
            <Plus size={18} />
            <span>New Note</span>
        </button>
    )
}
