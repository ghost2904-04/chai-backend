import mongoose from "mongoose";
import { DB_NAME } from "../const.js";

//2 points to be noted async nd in try and catch for smoother handling
const connectDB=async()=>{//har wkt db m connection k lie time lgta h islie async likhan important h [POINT TO BE NOTED!!]
    try{
       const connectionInstance= await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
       console.log(`\nMongoDB connected!! DB HOST: ${connectionInstance.connection.host}`);
    }catch(error){
        console.log("MONGODB connection FAILED",error);
        process.exit(1);
    }
}

export default connectDB