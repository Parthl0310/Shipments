import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        const connectInstance=await mongoose.connect(`${process.env.MONGODB_URI}`)
        console.log(`{Database Is now Connected}`);
    } catch (error) {
        console.log(`{Database Is Not Connected}`,error);
    }
}

export default connectDB;