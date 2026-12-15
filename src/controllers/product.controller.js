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

        const id = req.params()
        const product = await Product.find(id)
        return res.status(200).json({
            success: true,
            count: product.length,
            data: product
        })
    } catch (error) {

    }
}


export const createProduct = async (req, res) => {
    try {

    } catch (error) {

    }
}

export const updateProduct = async (req, res) => {
    try {

    } catch (error) {

    }
}


export const deleteProduct = async (req, res) => {
    try {

    } catch (error) {

    }
}