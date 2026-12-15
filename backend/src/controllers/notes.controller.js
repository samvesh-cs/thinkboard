import Note from "../models/note.model.js"

async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({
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

async function getNoteById(req, res) {
    try {
        const { id } = req.params

        const note = await Note.findById(id)

        res.status(200).json({
            success: true,
            message: "Note fetched successfully",
            note
        })
    } catch (error) {
        console.log("Error in getNoteById controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

async function createNote(req, res) {
    try {
        const { title, content } = req.body

        const note = await Note.create({
            title,
            content
        })

        res.status(201).json({
            success: true,
            message: "Note created successfully",
            note
        })
    } catch (error) {
        console.log("Error in createNote controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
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


        const updatedNote = await Note.findByIdAndUpdate(
            id,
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

        const deletedNote = await Note.findByIdAndDelete(id)

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: "Note Note Found",
            })
        }

        res.status(201).json({
            success: true,
            message: "Note deleted successfully",
        })

    } catch (error) {
        console.log("Error in deleteNote controller :", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

export {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
}