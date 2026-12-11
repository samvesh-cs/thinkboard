import app from "./app.js";
import connectDB from "./config/db.js";
import "dotenv/config"
const PORT = process.env.PORT || 5000


async function startServer(){
    try {
        
        await connectDB()
        app.listen(PORT,()=>{
            console.log("Server Running On PORT: ",PORT);
            
        })
    } catch (error) {
        console.error("Error in Starting Server: ",error)
        
    }
}
startServer()