import mongoose from "mongoose";
import 'dotenv/config';
import express from 'express';


const MONGO_URI = process.env.MONGO_URI;



export default async function startDatabase() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB successfully');
    } catch (e) {
        console.log(e)
    }
}