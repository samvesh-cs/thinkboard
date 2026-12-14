import axios from "axios";
import { showSuccess, showError, showInfo } from "../utils/toast.jsx";

export const createNotes = async (noteData) => {
    const response = await axios.post(
        "http://localhost:5000/api/notes",
        {
            title: noteData.title,
            content: noteData.content
        }
    )
    return response.data.note
}


export const getNotes = async () => {
    const response = await axios.get(
        "http://localhost:5000/api/notes"
    )
    return response.data.notes;
}