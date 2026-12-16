import e from "express";
import { getProduct, getProductById, updateProduct, createProduct, deleteProduct } from "#controllers/admin/product.controller.js";
import { middleware } from "../../../middleware.js";

const router = e.Router()

router.get("/", middleware, getProduct)
router.get("/:id", middleware, getProductById)
router.post("/create", middleware, createProduct)
router.patch("/:id", middleware, updateProduct)
router.delete("/:id", middleware, deleteProduct)

export default router