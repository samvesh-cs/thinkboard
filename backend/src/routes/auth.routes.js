import { Router } from "express"
import {
    registerUser,
    loginUser,
    getCurrentUser,
    logout,
} from "../controllers/auth.controller.js";
import authenticateUser from "../middleware/auth.middleware.js"
import createRateLimiter from "../middleware/ratelimiter.middleware.js";
import { authLimiter } from "../config/upstash.js";

const router = Router();

router.post("/register", createRateLimiter(authLimiter), registerUser);
router.post("/login", createRateLimiter(authLimiter), loginUser);
router.get("/me", authenticateUser, getCurrentUser);

router.post("/logout", logout);

export default router;
