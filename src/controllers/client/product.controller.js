import mongoose from "mongoose";
import Product from "#models/products.model.js"

export const getProduct = async (req, res) => {
    try {
        const product = await Product.find()

        return res.status(200).json({
            success: true,
            count: product.length,
            data: product
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch Product",
        });
    }
}