import { createContext, useState } from "react";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import {
  getNotes,
  getFavoriteNotes,
  createNoteRequest,
  updateNoteRequest,
  deleteNoteRequest,
  toggleFavoriteRequest,
  getTrashNotes,
  restoreNoteRequest,
  permanentlyDeleteNoteRequest,
  emptyTrashRequest,
} from "../services/notesService.js";

export const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [favoriteNotes, setFavoriteNotes] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(true);

  const [trashNotes, setTrashNotes] = useState([]);
  const [trashLoading, setTrashLoading] = useState(true);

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

  async function fetchTrashNotes() {
    try {
      setTrashLoading(true);

      const response = await getTrashNotes();
      setTrashNotes(response);
    } catch (error) {
      console.error("Trash Fetch Error:", error);

      if (error.response?.status !== 429) {
        showError("Failed to load trash");
      }
    } finally {
      setTrashLoading(false);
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
      const deletedNote = await deleteNoteRequest(id);

      setNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      setFavoriteNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      setTrashNotes((prevNotes) => [deletedNote, ...prevNotes]);
      showSuccess("Note moved to trash");

      return deletedNote;
    } catch (error) {
      console.error("Error deleting note:", error);
      showError("Failed to delete note");
      throw error;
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

  async function restoreNote(id) {
    try {
      const restoredNote = await restoreNoteRequest(id);

      setTrashNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      setNotes((prevNotes) => [restoredNote, ...prevNotes]);

      showSuccess("Note restored successfully");

      return restoredNote;
    } catch (error) {
      console.error("Restore Error:", error);
      showError("Failed to restore note");
      throw error;
    }
  }

  async function emptyTrash() {
    try {
      const response = await emptyTrashRequest();

      setTrashNotes([]);

      showSuccess(`${response.deletedCount} notes removed forever`);
    } catch (error) {
      console.error("Empty Trash Error:", error);
      showError("Failed to empty the trash");
      throw error;
    }
  }

  async function permanentlyDeleteNote(id) {
    try {
      await permanentlyDeleteNoteRequest(id);

      setTrashNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      showSuccess("Note permanently deleted");
    } catch (error) {
      console.error("Permanent Delete Error:", error);
      showError("Failed to permanently delete note");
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
    trashNotes,
    setTrashNotes,
    trashLoading,
    setTrashLoading,

    fetchNotes,
    fetchFavoriteNotes,
    fetchTrashNotes,

    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    restoreNote,
    permanentlyDeleteNote,
    emptyTrash,

  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}
