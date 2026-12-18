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
    const response = await api.delete(`/notes/${id}`);
    return response.data.note;
};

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

export const getTrashNotes = async () => {
    const response = await api.get("/notes/trash");
    return response.data.notes;
};

export const restoreNoteRequest = async (id) => {
    const response = await api.patch(`/notes/${id}/restore`);
    return response.data.note;
};

export const permanentlyDeleteNoteRequest = async (id) => {
    await api.delete(`/notes/${id}/permanent`);
};

export const emptyTrashRequest = async (id) => {
    const response = await api.delete(`/notes/trash/empty`);
    return response.data;
};
