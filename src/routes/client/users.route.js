import e from "express";
import { registerUser } from "#controllers/users.controllers.js";



const router = e.Router();


router.post("/register", registerUser);


export default router;