import { useLocation } from "react-router";
import { Search } from "lucide-react";
import Button from "./Button";

export default function TopBar({
  onNewNote,
  searchQuery,
  setSearchQuery,
}) {
  const location = useLocation();

  const pageContent = {
    "/app": {
      title: "All Notes",
      subtitle: "Your ideas, thoughts and plans all in one place.",
    },
    "/app/favorites": {
      title: "Favourites",
      subtitle: "All the notes you've marked as favourites.",
    },
    "/app/trash": {
      title: "Trash",
      subtitle: "Manage your deleted notes.",
    },
  };

  const currentPage = pageContent[location.pathname] || pageContent["/"];

  return (

    <div className="flex flex-col gap-4 px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">

      {/* Page Information */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl lg:text-3xl">
          {currentPage.title}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          {currentPage.subtitle}
        </p>
      </div>

      {/* Search and Actions */}
      <div className="flex w-full items-center gap-2 sm:gap-3 lg:w-auto">

        {/* Search */}
        <div className="flex min-w-0 flex-1 rounded-md items-center gap-2 border border-border bg-card px-3 py-2.5 transition-colors focus-within:border-primary sm:py-3 lg:w-64 lg:flex-none">

          <Search
            size={18}
            className="shrink-0 text-muted-foreground"
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search notes..."
            aria-label="Search notes"
            className="w-full min-w-0 rounded-md bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        {/* New Note */}
        {location.pathname !== "/trash" && (
          <Button onNewNote={onNewNote} />
        )}

      </div>
    </div>

  );
}
