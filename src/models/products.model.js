import mongoose from "mongoose";



const productSchema = new mongoose.Schema({
    name: { type: String, require: true },
    description: { type: String, require: true },
    price: { type: Number, require: true, min: 0, },
    stock: { type: Number, require: true, min: 0, default: 0, },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: true,
        index: true,
    },
    brand: { type: String, required: true },
    ratings: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    isActive: { type: Boolean, required: true }
})

const Product = mongoose.model('product', productSchema)

export default Product