import mongoose  from "mongoose";
import { DB_NAME } from "../constants.js";      


const connectDb=async ()=>{
    try{
        const  connectionInstance=await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log("DB connected successfully");
        console.log(`mongodb connected db host ${connectionInstance.connection.host}`);
    }
    catch(err){
        console.log("DB connection error", err);
        process.exit(1);
    }
}
export default connectDb;