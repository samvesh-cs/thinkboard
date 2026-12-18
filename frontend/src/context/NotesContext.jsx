import { createContext, useState } from "react";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import {
  getNotes,
  getFavoriteNotes,
  createNoteRequest,
  updateNoteRequest,
  deleteNoteRequest,
  toggleFavoriteRequest,

} from "../services/notesService.js";

export const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favoriteNotes, setFavoriteNotes] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(true);

  async function fetchNotes() {
    try {
      setLoading(true);

      const response = await getNotes();

      setNotes(response);
    } catch (error) {
      console.error("Notes Fetch Error", error);

      if (error.response?.status !== 429) {
        showError("Failed to load notes");
      }
    } finally {
      setLoading(false);
    }
  }

  async function fetchFavoriteNotes() {
    try {
      setFavoritesLoading(true);

      const response = await getFavoriteNotes();
      setFavoriteNotes(response);
    } catch (error) {
      console.error("Favorites Fetch Error:", error);

      if (error.response?.status !== 429) {
        showError("Failed to load favorite notes");
      }
    } finally {
      setFavoritesLoading(false);
    }
  }

  async function createNote(noteData) {
    console.log("New note:", noteData);
    try {
      const response = await createNoteRequest(noteData);

      setNotes((prevNotes) => [response, ...prevNotes]);

      showSuccess("Note created successfully");
    } catch (error) {
      console.log("Error creating note:", error);
      showError("Failed to create note");
    }
  }

  async function deleteNote(id) {
    try {
      await deleteNoteRequest(id);

      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));

      showSuccess("Note Deleted Successfully");
    } catch (error) {
      console.log("Error in deleting the note: ", error);
      showError("Failed to delete the note");
    }
  }

  async function updateNote(id, noteData) {
    try {
      console.log(noteData);

      const updatedNote = await updateNoteRequest(id, noteData);

      setNotes((prevNotes) =>
        prevNotes.map((note) => (note._id === id ? updatedNote : note)),
      );

      showSuccess("Note updated successfully");

      return updatedNote;
    } catch (error) {
      console.log("Error updating note: ", error);
      throw error;
    }
  }

  async function toggleFavorite(id) {
    try {
      const updatedNote = await toggleFavoriteRequest(id);

      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id ? updatedNote : note
        )
      );

      setFavoriteNotes((prevNotes) => {
        if (updatedNote.isFavorite) {
          return [updatedNote, ...prevNotes.filter(
            (note) => note._id !== id
          )];
        }

        return prevNotes.filter((note) => note._id !== id);
      });

      showSuccess(
        updatedNote.isFavorite
          ? "Added to favourites"
          : "Removed from favourites"
      );

      return updatedNote
    } catch (error) {
      console.error("Error toggling favourite:", error);

      if (error.response?.status !== 429) {
        showError("Failed to update favourite");
      }
      throw error;
    }
  }

  const value = {
    notes,
    setNotes,

    loading,
    setLoading,

    favoriteNotes,
    setFavoriteNotes,

    favoritesLoading,
    setFavoritesLoading,

    fetchNotes,
    fetchFavoriteNotes,

    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,

  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}
