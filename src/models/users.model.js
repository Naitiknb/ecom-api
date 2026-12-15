import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, require: true },
    email: {
        type: String, require: true, unique: true,
        lowercase: true,
        trim: true,
    },
    password: { type: String, require: true },
    phone: { type: String, require: true },
    role: { type: String, enum: ['user', 'admin'], require: true, default: "user", default: "active", },
    status: { type: String, enum: ['user', 'admin'], require: true },
    age: Number,
    createdAt: { type: Date, default: Date.now }
})


const User = mongoose.model('user', userSchema)

export default User