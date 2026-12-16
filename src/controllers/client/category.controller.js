
import mongoose from "mongoose";
import Category from "#models/category.model.js";


export const getAllCategory = async (req, res) => {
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