import express from "express"
import notesRoutes from "./routes/notes.routes.js"
import rateLimiter from "./middleware/ratelimiter.middleware.js"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())
app.use(rateLimiter)
app.use("/api/notes",notesRoutes)

export default app