
import express from "express";

import {
    getCategory,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from "#controllers/admin/category.controller.js";

const router = express.Router();

router.get("/", getCategory);
router.get("/:id", getCategoryById);
router.post("/create", createCategory);
router.patch("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
