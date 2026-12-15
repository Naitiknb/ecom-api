import mongoose from "mongoose";
import User from "../models/users.model.js";


export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
        });
    }
}


export const getUserById = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID format",
            });
        }
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }

}


export const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: "user",
        });
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: { id: user._id, name: user.name, email: user.email, role: user.role },
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to register user",
        });
    }
}

export const createAdmin = async (req, res) => {
    try {
        const { name, email, password, phone, status, age } = req.body;

        const admin = await User.create({
            name,
            email,
            password,
            phone,
            age,
            role: "admin",
            status: "active"
        });

        return res.status(201).json({
            success: true,
            message: "Admin created successfully",
            name: admin.name

        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}


export const updateUser = async (req, res) => {
    try {
        const { id } = req.params
        const { name, email, password, phone } = req.body

        const user = await User.findByIdAndUpdate(id, {
            name, email, password, phone
        }, { new: true, runValidators: true })

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}


export const deleteUser = async (req, res) => {
    try {

        const { id } = req.params
        const deletedUser = await User.findByIdAndDelete(id)

        if (!deleteUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: deletedUser,
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to delete user",
        });
    }
}