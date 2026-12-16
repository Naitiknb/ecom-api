import e from "express";
import { registerUser, getMyProfile, updateMyProfile, updatePassword } from "#controllers/client/users.controllers.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.post("/register", registerUser);
router.get("/myProfile", middleware, getMyProfile)
router.patch("/update-profile", middleware, updateMyProfile)
router.patch("/change-password", middleware, updatePassword);


export default router;