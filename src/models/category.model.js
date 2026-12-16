import mongoose from "mongoose";


const categorySchema = new mongoose.Schema({
    name: {
        type: String, required: true, trim: true,
        unique: true,
    },
    Category: { type: mongoose.Schema.Types.ObjectId, ref: "category", required: true, },
    description: {
        type: String, required: true, trim: true,
        default: "",
    },
    isActive: { type: Boolean, required: true, default: true, },

}, { timestamps: true })


const Category = mongoose.model("category", categorySchema)


export default Category