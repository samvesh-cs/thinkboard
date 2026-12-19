
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useContext } from "react";

import { NotesContext } from "./NotesContext.js";
import { NotesProvider } from "./NotesContext.jsx";

import {
    createNoteRequest,
    updateNoteRequest,
    deleteNoteRequest,
    toggleFavoriteRequest,
    restoreNoteRequest,
} from "../services/notesService.js";

vi.mock("../services/notesService.js", () => ({
    getNotes: vi.fn(),
    getFavoriteNotes: vi.fn(),
    getTrashNotes: vi.fn(),
    createNoteRequest: vi.fn(),
    updateNoteRequest: vi.fn(),
    deleteNoteRequest: vi.fn(),
    toggleFavoriteRequest: vi.fn(),
    restoreNoteRequest: vi.fn(),
    permanentlyDeleteNoteRequest: vi.fn(),
    emptyTrashRequest: vi.fn(),
}));

vi.mock("../utils/toast.jsx", () => ({
    showSuccess: vi.fn(),
    showError: vi.fn(),
}));

const wrapper = ({ children }) => (
    <NotesProvider>{children}</NotesProvider>
);

beforeEach(() => {
    vi.clearAllMocks();
});

describe("NotesContext", () => {

    it("creates a note and adds it to the notes list", async () => {
        const newNote = {
            _id: "1",
            title: "Test note",
            content: "Testing creation",
            isFavorite: false,
        };

        createNoteRequest.mockResolvedValue(newNote);

        const { result } = renderHook(
            () => useContext(NotesContext),
            { wrapper }
        );

        await act(async () => {
            await result.current.createNote(newNote);
        });

        expect(result.current.notes).toContainEqual(newNote);
    });

    it("updates an existing note", async () => {
        const updatedNote = {
            _id: "1",
            title: "Updated title",
            content: "Updated content",
            isFavorite: false,
        };

        updateNoteRequest.mockResolvedValue(updatedNote);

        const { result } = renderHook(
            () => useContext(NotesContext),
            { wrapper }
        );

        await act(async () => {
            await result.current.createNote(updatedNote);
            await result.current.updateNote("1", updatedNote);
        });

        expect(result.current.notes).toEqual([updatedNote]);
    });

    it("deletes a note and moves it to trash", async () => {
        const note = {
            _id: "1",
            title: "Test note",
            content: "Testing deletion",
            isFavorite: false,
        };

        deleteNoteRequest.mockResolvedValue(note);

        const { result } = renderHook(
            () => useContext(NotesContext),
            { wrapper }
        );

        await act(async () => {
            await result.current.createNote(note);
            await result.current.deleteNote("1");
        });

        expect(result.current.notes).toHaveLength(0);
        expect(result.current.trashNotes).toContainEqual(note);
    });

    it("toggles a note as favourite", async () => {
        const favoriteNote = {
            _id: "1",
            title: "Test note",
            content: "Favourite test",
            isFavorite: true,
        };

        toggleFavoriteRequest.mockResolvedValue(favoriteNote);

        const { result } = renderHook(
            () => useContext(NotesContext),
            { wrapper }
        );

        await act(async () => {
            await result.current.createNote(favoriteNote);
            await result.current.toggleFavorite("1");
        });

        expect(result.current.favoriteNotes).toContainEqual(favoriteNote);
    });

    it("restores a deleted note", async () => {
        const note = {
            _id: "1",
            title: "Test note",
            content: "Restore test",
            isFavorite: false,
        };

        restoreNoteRequest.mockResolvedValue(note);

        const { result } = renderHook(
            () => useContext(NotesContext),
            { wrapper }
        );

        await act(async () => {
            await result.current.deleteNote("1");
            await result.current.restoreNote("1");
        });

        expect(result.current.trashNotes).toHaveLength(0);
        expect(result.current.notes).toContainEqual(note);
    });

});
