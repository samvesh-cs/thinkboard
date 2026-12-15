import axios from "axios";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";
import api from "../lib/axios.js";

export const getNotes = async () => {
    const response = await api.get(
        "/notes"
    )
    return response.data.notes;
}

export const createNoteRequest = async (noteData) => {
    const response = await api.post(
        "/notes",
        {
            title: noteData.title,
            content: noteData.content
        }
    )
    return response.data.note
}

export const deleteNoteRequest = async (id) => {
    await api.delete(`/notes/${id}`)
}

export const updateNoteRequest = async (id, noteData) => {
    const response = await api.put(
        `/notes/${id}`,
        {
            title: noteData.title,
            content: noteData.content,
        }
    );
    return response.data.note;

}