
import mongoose from "mongoose";
import Category from "../models/categories.model.js";


// GET ALL CATEGORIES
export const getCategory = async (req, res) => {
    try {
        const category = await Category.find();

        return res.status(200).json({
            success: true,
            count: category.length,
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch Categories"
        });
    }
};


// GET CATEGORY BY ID
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Category ID format"
            });
        }

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// CREATE CATEGORY
export const createCategory = async (req, res) => {
    try {
        const { name, description, isActive } = req.body;

        const category = await Category.create({
            name,
            description,
            isActive
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: {
                id: category._id,
                name: category.name
            }
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to create Category"
        });
    }
};


// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Category ID format"
            });
        }

        const { name, description, isActive } = req.body;

        const category = await Category.findByIdAndUpdate(
            id,
            {
                name,
                description,
                isActive
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: category
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to update Category"
        });
    }
};


// DELETE CATEGORY
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Category ID format"
            });
        }

        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to delete Category"
        });
    }
};
