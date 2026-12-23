import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import notesRoutes from "./routes/notes.routes.js";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import createRateLimiter from "./middleware/ratelimiter.middleware.js";
import { generalLimiter } from "./config/upstash.js";

const app = express()

app.set("trust proxy", 1);
app.use(helmet());

const allowedOrigins = process.env.FRONTEND_URLS
    .split(",")
    .map((url) => url.trim());

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Thinkboard API is running",
    });
});

app.use("/api", createRateLimiter(generalLimiter));
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());


app.use("/api/auth", authRoutes)
app.use("/api/notes", notesRoutes)

app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

app.use(errorHandler);


export default app