import { createContext, useState } from "react";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import {
  getNotes,
  createNoteRequest,
  updateNoteRequest,
  deleteNoteRequest,
} from "../services/notesService.js";

export const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchNotes() {
    try {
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

  const value = {
    notes,
    setNotes,
    loading,
    setLoading,

    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}
