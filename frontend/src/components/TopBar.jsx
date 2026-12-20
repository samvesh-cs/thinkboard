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
    <div className="mb-5 flex flex-col gap-4 sm:mb-6 lg:flex-row lg:items-center lg:justify-between">

      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          {currentPage.title}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          {currentPage.subtitle}
        </p>
      </div>

      <div className="flex w-full items-center gap-2 sm:gap-3 lg:w-auto">

        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 transition-colors focus-within:border-primary lg:w-64 lg:flex-none">
          <Search
            size={18}
            className="shrink-0 text-muted-foreground"
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search notes..."
            className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        {
          location.pathname !== "/trash" &&

          <Button
            onNewNote={onNewNote}
          />
        }

      </div>
    </div>
  );
}
