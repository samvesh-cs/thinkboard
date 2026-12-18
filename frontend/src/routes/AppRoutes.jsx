import { Routes, Route } from "react-router";

import NotesPage from "../pages/NotesPage.jsx";
import FavoritesPage from "../pages/FavoritesPage.jsx";

export default function AppRoutes({ onOpen, onEdit, onDelete,onNewNote }) {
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
    </Routes>
  );
}
