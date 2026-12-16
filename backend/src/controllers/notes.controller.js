import Note from "../models/note.model.js"

async function getAllNotes(req, res) {
    try {
        const notes = await Note.find({
            isDeleted: { $ne: true }
        }).sort({
            createdAt: -1
        })

        res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            notes
        })
    } catch (error) {
        console.log("Error in getAllNotes controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })

    }

}

async function getFavouriteNotes(req, res) {
    try {
        const notes = await Note.find({
            isFavorite: true,
            isDeleted: { $ne: true }
        }).sort({
            createdAt: -1
        })

        res.status(200).json({
            success: true,
            message: "Favourite notes fetched successfully",
            notes
        })
    } catch (error) {
        console.log("Error fetching favourite notes :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })

    }

}

async function getNoteById(req, res) {
    try {
        const { id } = req.params;

        const note = await Note.findOne({
            _id: id,
            isDeleted: { $ne: true }
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Note fetched successfully",
            note
        });

    } catch (error) {
        console.error("Error fetching note:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

async function createNote(req, res) {
    try {
        const { title, content } = req.body

        if (
            typeof title !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid title and content are required"
            });
        }

        const note = await Note.create({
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
    } catch (error) {
        console.error("Error creating note:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

async function updateNote(req, res) {
    try {
        const { id } = req.params
        const { title, content } = req.body

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
        }

        const updatedNote = await Note.findOneAndUpdate(
            {
                _id: id,
                isDeleted: { $ne: true }
            },
            {
                title: title.trim(),
                content: content.trim(),
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note: updatedNote,
        });
    } catch (error) {
        console.log("Error in updateNote controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

async function deleteNote(req, res) {
    try {
        const { id } = req.params

        const deletedNote = await Note.findOneAndUpdate(
            {
                _id: id,
                isDeleted: { $ne: true }
            },
            {
                isDeleted: true,
                deletedAt: new Date()
            },
            {
                new: true
            }
        )

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "Note moved to trash",
            note: deletedNote
        });

    } catch (error) {
        console.log("Error deleting note :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

async function restoreNote(req, res) {
    try {
        const { id } = req.params

        const restoredNote = await Note.findOneAndUpdate(
            {
                _id: id,
                isDeleted: true
            },
            {
                isDeleted: false,
                deletedAt: null
            },
            {
                new: true
            }
        )

        if (!restoredNote) {
            return res.status(404).json({
                success: false,
                message: "Deleted note not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "Note restored successfully",
            note: restoredNote
        });

    } catch (error) {
        console.log("Error restoring note :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

async function permanentlyDeleteNote(req, res) {
    try {
        const { id } = req.params

        const deletedNote = await Note.findOneAndDelete({
            _id: id,
            isDeleted: true
        });

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: "Deleted note not found"
            });
        }


        res.status(200).json({
            success: true,
            message: "Note permanently deleted"
        });

    } catch (error) {
        console.error("Error permanently deleting note:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }

}

async function toggleFavourite(req, res) {
    try {
        const { id } = req.params

        const note = await Note.findOne({
            _id: id,
            isDeleted: { $ne: true }
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        note.isFavorite = !note.isFavorite

        await note.save()

        res.status(200).json({
            success: true,
            message: note.isFavorite
                ? "Note added to favourites"
                : "Note removed from favourites",
            note,
        });
    } catch (error) {
        console.log("Error in toggleFavourite controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

async function getTrashNotes(req, res) {
    try {
        const notes = await Note.find({
            isDeleted: true
        }).sort({
            deletedAt: -1
        });

        res.status(200).json({
            success: true,
            message: "Trash notes fetched successfully",
            notes
        });

    } catch (error) {
        console.error("Error fetching trash notes:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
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
    toggleFavourite
}