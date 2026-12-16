import e from "express";
import { getAllCategory  } from "#controllers/client/category.controller.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.get("/categories", getAllCategory)



export default router;