import { Plus, Search } from "lucide-react"

export default function TopBar() {
    return (
        <div className="flex justify-between mb-8">
            <div className="flex flex-col ">

                <h1 className="text-3xl font-bold text-foreground">All Notes</h1>
                <p className="text-muted-foreground">Your ideas, thoughts and plan all in one place</p>
            </div>

            <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2  border border-border px-3 py-2 bg-card text-foreground placeholder:text-muted-foreground rounded-md">
                    <Search
                        className="text-muted-foreground"
                        size={20} />
                    <input
                        type="text"
                        className="outline-none"
                        placeholder="Search Notes..." />
                </div>
                <button className="bg-primary font-semibold text-lg flex justify-center gap-1 items-center px-3 py-2 rounded-md">
                    <Plus size={20} className="text-black" /> New Note
                </button>
            </div>
        </div>
    )
}
