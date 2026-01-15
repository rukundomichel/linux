import express from "express";
import dotenv from 'dotenv'
import { connectDb } from "./db.js";

dotenv.config();



const app = express();

app.get('/', (req, res)=>{
    res.status(200).json({Success: true, Message: "App running successful! Teacher This is done by michel rukundo"})
})

app.listen(2900, ()=>{
    console.log('App running on port : 2900')
})