import { Router } from "express"
import {
    registerUser,
    loginUser,
    getCurrentUser,
    logout,
} from "../controllers/auth.controller.js";
import authenticateUser from "../middleware/auth.middleware.js"

const router = Router();

router.get("/me", authenticateUser, getCurrentUser);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);

export default router;
