import mongoose from "mongoose";
import Product from "../models/products.model.js"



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


export const getProductById = async (req, res) => {
    try {

        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID format",
            });
        }
        const product = await Product.findById(id)


        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        return res.status(200).json({
            success: true,
            data: product
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


export const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, category, brand, ratings, isActive } = req.body


        const product = await Product.create({
            name, description, price, stock, category, brand, ratings, isActive
        })

        res.status(200).json({
            success: true,
            message: "Product created successfully",
            data: { id: product._id, name: product.name },
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to Create Product",
        });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID format",
            });
        }
        const { name, description, price, stock, category, brand, ratings, isActive } = req.body

        const product = await Product.findByIdAndUpdate(id, {
            name, description, price, stock, category, brand, ratings, isActive
        }, {
            new: true,
            runValidators: true
        })

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }


        res.status(200).json({
            success: true,
            message: "Product Updated successfully",
            data: { id: product._id, name: product.name },
        })


    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to Update Product",
        });
    }
}


export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID format",
            });

        }

        const deleteProduct = await Product.findByIdAndDelete(id)


        if (!deleteProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Product Delete successfully",
            deleteProduct
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to Delete Product",
        })
    }
}