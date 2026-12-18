import { Routes, Route } from "react-router";
import NotesPage from "../pages/NotesPage.jsx";
import FavoritesPage from "../pages/FavoritesPage.jsx";
import TrashPage from "../pages/TrashPage.jsx";

export default function AppRoutes({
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
            onOpen={onOpen}
            onEdit={onEdit}
            onDelete={onDelete}
            onNewNote={onNewNote}
          />
        }
      />

      <Route
        path="/favourites"
        element={
          <FavoritesPage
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
            onPermanentDelete={onPermanentDelete}
            onEmptyTrash={onEmptyTrash}
          />
        }
      />
    </Routes>
  );
}
