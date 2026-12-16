import e from "express";
import { getAllProduct } from "#controllers/client/product.controller.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.get("/products", getAllProduct)



export default router;