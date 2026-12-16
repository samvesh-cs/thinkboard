import { Router } from "express"
import {
    createNote,
    deleteNote,
    getAllNotes,
    getFavouriteNotes,
    getNoteById,
    getTrashNotes,
    permanentlyDeleteNote,
    restoreNote,
    toggleFavourite,
    updateNote
} from "../controllers/notes.controller.js"

const router = Router()

router.get("/", getAllNotes)
router.get("/favourites", getFavouriteNotes)
router.get("/trash", getTrashNotes)
router.get("/:id", getNoteById)

router.post("/", createNote)

router.put("/:id", updateNote)

router.delete("/:id", deleteNote)
router.delete("/:id/permanent", permanentlyDeleteNote);

router.patch("/:id",toggleFavourite )
router.patch("/:id/restore", restoreNote);

export default router