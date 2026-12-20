import express from "express"
import notesRoutes from "./routes/notes.routes.js"
import authRoutes from  "./routes/auth.routes.js"
import rateLimiter from "./middleware/ratelimiter.middleware.js"
import errorHandler from "./middleware/error.middleware.js"
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express()

app.use(
    cors({
        origin: process.env.FRONTEND_URL || "http://localhost:5173",
        credentials: true,
    })
);
app.use(express.json())
app.use(cookieParser());
app.use(rateLimiter)

app.use("/api/auth", authRoutes)
app.use("/api/notes", notesRoutes)

// unknown routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

app.use(errorHandler);


export default app