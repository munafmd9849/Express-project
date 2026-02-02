//require("dotenv").config({path:"./.env"});
import dotenv from "dotenv";
import connectDb from "./db/index.js";

dotenv.config({
    path: "./.env" 
});

connectDb();








/*

import express from "express";
import dotenv from "dotenv"; // this wont work bcz u have not configured it

dotenv.config();
const app=express();

(async ()=>{
    try{
        await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        app.on("Error",(err)=>{
            console.log("Express app error", err);
            throw err;
        });
        app.listen(process.env.PORT,()=>{
            console.log(`Server is running on port ${process.env.PORT}`);
        })

    }
    catch(err){
        console.log("DB connection error", err);
        throw err;
    }   
})()

*/