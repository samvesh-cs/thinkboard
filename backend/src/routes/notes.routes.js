import { Router } from "express"
import authenticateUser from "../middleware/auth.middleware.js"
import asyncHandler from "../utils/asyncHandler.js"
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
    updateNote,
    emptyTrash
} from "../controllers/notes.controller.js"

const router = Router()

router.use(authenticateUser)

router.get("/", asyncHandler(getAllNotes))
router.get("/favourites", asyncHandler(getFavouriteNotes))
router.get("/trash", asyncHandler(getTrashNotes))

router.delete("/trash/empty", asyncHandler(emptyTrash))

router.get("/:id", asyncHandler(getNoteById))

router.post("/", asyncHandler(createNote))

router.put("/:id", asyncHandler(updateNote))

router.delete("/:id", asyncHandler(deleteNote))
router.delete("/:id/permanent", asyncHandler(permanentlyDeleteNote));

router.patch("/:id/favourite",asyncHandler(toggleFavourite) )
router.patch("/:id/restore", asyncHandler(restoreNote));

export default router