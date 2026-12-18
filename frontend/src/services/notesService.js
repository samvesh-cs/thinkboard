import api from "../lib/axios.js";

export const getNotes = async () => {
    const response = await api.get(
        "/notes"
    )
    return response.data.notes;
}

export const getFavoriteNotes = async () => {
    const response = await api.get(
        "/notes/favourites"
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

export const toggleFavoriteRequest = async (id) => {
    const response = await api.patch(`/notes/${id}/favourite`);

    return response.data.note;
};