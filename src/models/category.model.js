import mongoose from "mongoose";


const categorySchema = new mongoose.Schema({
    name: {
        type: String, require: true, trim: true,
        unique: true,
    },
    Category: { type: mongoose.Schema.Types.ObjectId, ref: "category", required: true, },
    description: {
        type: String, require: true, trim: true,
        default: "",
    },
    isActive: { type: Boolean, require: true, default: true, },

}, { timestamps: true })


const Category = mongoose.model("category", categorySchema)


export default Category