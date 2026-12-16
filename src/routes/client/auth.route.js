import e from "express";
import { login, logout } from "#controllers/client/auth.controller.js";
import { middleware } from "../../../middleware.js";



const router = e.Router();


router.post("/login", login);
router.post("/logout", middleware, logout)



export default router;