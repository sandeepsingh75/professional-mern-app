// require('dotenv').config({path:'./env'})
import dotenv from 'dotenv';

import connectDB from "./db/index.js";
import express from 'express';

const app = express();

const result = dotenv.config({
    path: './.env'
})


console.log("Dotenv error:", result.error);
console.log("Mongo URI available:", !!process.env.MONGODB_URI);

connectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("Connection error:", err);
        throw error
    })

    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`Server is running at port : ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("MongoDB connection failed!!", err)
})












/*
import mongoose from "mongoose";
import {DB_NAME} from "../src/constants"
import express from 'express';
const app = express();

// ()()  // ifi
(async()=>{
try{
await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
app.on("error",(error)=>{
    console.log("Error:", error);
    throw error
})

app.listen(process.env.port, ()=>{
    console.log(`App is listening on port ${process.env.PORT}`)
})
}catch(err){
    console.log("Error:",err)
}
})()  */