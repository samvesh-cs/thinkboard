import { Router } from "express"
import { googleLogin,logout,getCurrentUser } from "../controllers/auth.controller.js";
import authenticateUser from "../middleware/auth.middleware.js"

const router = Router();

router.get("/me",authenticateUser, getCurrentUser);
router.post("/google", googleLogin);
router.post("/logout", logout);

export default router;
