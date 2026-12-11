import mongoose from "mongoose"

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("DB Connected Successfully");
        
        
    } catch (error) {
        console.error("Database Connection Error: ",error);
        process.exit(1)
        
    }
}

export default connectDB