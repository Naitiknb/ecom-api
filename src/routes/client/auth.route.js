import e from "express";
import { login, logout, loginLimiter } from "#controllers/client/auth.controller.js";
import { middleware } from "../../../middleware.js";



const router = e.Router();


router.post("/login", loginLimiter, login);
router.post("/logout", middleware, logout)



export default router;