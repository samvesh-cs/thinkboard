
import { Plus, Search } from "lucide-react";

export default function TopBar({setIsCreateOpen}) {
  return (
    <div className="mb-5 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">

      {/* Heading */}
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          All Notes
        </h1>

        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Your ideas, thoughts and plans all in one place.
        </p>
      </div>

      {/* Search and New Note */}
      <div className="flex w-full items-center gap-2 sm:gap-3 lg:w-auto">

        {/* Search Input */}
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 transition-colors focus-within:border-primary lg:w-64 lg:flex-none">
          <Search
            size={18}
            className="shrink-0 text-muted-foreground"
          />

          <input
            type="text"
            placeholder="Search notes..."
            className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        {/* New Note Button */}
        <button
          type="button"
          onClick={()=>{
            setIsCreateOpen(true)
          }}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-4 sm:py-2.5"
        >
          <Plus size={18} />
          <span>New Note</span>
        </button>

      </div>
    </div>
  );
}
