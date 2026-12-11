import express from "express"
import notesRoutes from "./routes/notes.routes.js"
import rateLimiter from "./middleware/ratelimiter.middleware.js"

const app = express()

app.use(express.json())
app.use(rateLimiter)
app.use("/api/notes",notesRoutes)

export default app