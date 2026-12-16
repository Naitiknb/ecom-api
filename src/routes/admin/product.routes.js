import e from "express";
import { getProduct, getProductById, updateProduct, createProduct, deleteProduct } from "#controllers/admin/product.controller.js";

const router = e.Router()

router.get("/", getProduct)
router.get("/:id", getProductById)
router.post("/create", createProduct)
router.patch("/:id", updateProduct)
router.delete("/:id", deleteProduct)

export default router