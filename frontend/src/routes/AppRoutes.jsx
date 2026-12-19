import { Routes, Route } from "react-router";
import NotesPage from "../pages/NotesPage.jsx";
import FavoritesPage from "../pages/FavoritesPage.jsx";
import TrashPage from "../pages/TrashPage.jsx";
import NotFound from "../pages/NotFound.jsx";

export default function AppRoutes({
  searchQuery,
  onOpen,
  onEdit,
  onDelete,
  onNewNote,
  onPermanentDelete,
  onEmptyTrash,
}) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <NotesPage
            searchQuery={searchQuery}
            onOpen={onOpen}
            onEdit={onEdit}
            onDelete={onDelete}
            onNewNote={onNewNote}
          />
        }
      />

      <Route
        path="/favorites"
        element={
          <FavoritesPage
            searchQuery={searchQuery}
            onOpen={onOpen}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        }
      />

      <Route
        path="/trash"
        element={
          <TrashPage
            searchQuery={searchQuery}
            onPermanentDelete={onPermanentDelete}
            onEmptyTrash={onEmptyTrash}
          />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
