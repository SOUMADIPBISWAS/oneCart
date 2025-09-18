import express from "express"
import { registration } from "../controller/authController.js";

const authRoutes = express.Router();

authRoutes.get("/",(req,res)=>{
    res.send("hello backend")
})

authRoutes.post("/registration",registration)


export default authRoutes