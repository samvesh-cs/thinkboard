import Note from "../models/note.model.js";
import AppError from "../utils/AppError.js";

async function getAllNotes(req, res) {
    const notes = await Note.find({
        userId: req.userId,
        isDeleted: { $ne: true }
    }).sort({
        createdAt: -1
    });

    res.status(200).json({
        success: true,
        message: "Notes fetched successfully",
        notes
    });
}

async function getFavouriteNotes(req, res) {
    const notes = await Note.find({
        userId: req.userId,
        isFavorite: true,
        isDeleted: { $ne: true }
    }).sort({
        createdAt: -1
    });

    res.status(200).json({
        success: true,
        message: "Favourite notes fetched successfully",
        notes
    });
}

async function getNoteById(req, res) {
    const { id } = req.params;

    const note = await Note.findOne({
        _id: id,
        userId: req.userId,
        isDeleted: { $ne: true }
    });

    if (!note) {
        throw new AppError("Note not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Note fetched successfully",
        note
    });
}

async function createNote(req, res) {
    const { title, content } = req.body;

    if (
        typeof title !== "string" ||
        typeof content !== "string" ||
        !title.trim() ||
        !content.trim() ||
        title.trim().length > 100 ||
        content.trim().length > 10000
    ) {
        throw new AppError(
            "Title must be at most 100 characters and content at most 10,000 characters",
            400
        );
    }

    const note = await Note.create({
        userId: req.userId,
        title: title.trim(),
        content: content.trim(),
        isFavorite: false,
        isDeleted: false,
        deletedAt: null
    });

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        note
    });
}

async function updateNote(req, res) {
    const { id } = req.params;
    const { title, content } = req.body;

    if (
        typeof title !== "string" ||
        typeof content !== "string" ||
        !title.trim() ||
        !content.trim() ||
        title.trim().length > 100 ||
        content.trim().length > 10000
    ) {
        throw new AppError(
            "Title must be at most 100 characters and content at most 10,000 characters",
            400
        );
    }

    const updatedNote = await Note.findOneAndUpdate(
        {
            _id: id,
            userId: req.userId,
            isDeleted: { $ne: true }
        },
        {
            title: title.trim(),
            content: content.trim()
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    if (!updatedNote) {
        throw new AppError("Note not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Note updated successfully",
        note: updatedNote
    });
}

async function deleteNote(req, res) {
    const { id } = req.params;

    const deletedNote = await Note.findOneAndUpdate(
        {
            _id: id,
            userId: req.userId,
            isDeleted: { $ne: true }
        },
        {
            isDeleted: true,
            deletedAt: new Date()
        },
        {
            returnDocument: "after"
        }
    );

    if (!deletedNote) {
        throw new AppError("Note not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Note moved to trash",
        note: deletedNote
    });
}

async function restoreNote(req, res) {
    const { id } = req.params;

    const restoredNote = await Note.findOneAndUpdate(
        {
            _id: id,
            userId: req.userId,
            isDeleted: true
        },
        {
            isDeleted: false,
            deletedAt: null
        },
        {
            returnDocument: "after"
        }
    );

    if (!restoredNote) {
        throw new AppError("Deleted note not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Note restored successfully",
        note: restoredNote
    });
}

async function emptyTrash(req, res) {
    const result = await Note.deleteMany({
        userId: req.userId,
        isDeleted: true
    });

    res.status(200).json({
        success: true,
        message: "Trash emptied successfully",
        deletedCount: result.deletedCount
    });
}

async function permanentlyDeleteNote(req, res) {
    const { id } = req.params;

    const deletedNote = await Note.findOneAndDelete({
        _id: id,
        userId: req.userId,
        isDeleted: true
    });

    if (!deletedNote) {
        throw new AppError("Deleted note not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Note permanently deleted"
    });
}

async function toggleFavourite(req, res) {
    const { id } = req.params;

    const note = await Note.findOne({
        _id: id,
        userId: req.userId,
        isDeleted: { $ne: true }
    });

    if (!note) {
        throw new AppError("Note not found", 404);
    }

    note.isFavorite = !note.isFavorite;

    await note.save();

    res.status(200).json({
        success: true,
        message: note.isFavorite
            ? "Note added to favourites"
            : "Note removed from favourites",
        note
    });
}

async function getTrashNotes(req, res) {
    const notes = await Note.find({
        userId: req.userId,
        isDeleted: true
    }).sort({
        deletedAt: -1
    });

    res.status(200).json({
        success: true,
        message: "Trash notes fetched successfully",
        notes
    });
}

export {
    getAllNotes,
    getFavouriteNotes,
    getTrashNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentlyDeleteNote,
    toggleFavourite,
    emptyTrash
};