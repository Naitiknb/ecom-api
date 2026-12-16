import mongoose from "mongoose";
import User from "../../models/users.model.js";

// user get profile 
export const getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");;

        if (!user) {
            return res.status(404).json({
                message: "No User Found"
            })
        }

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to Find User",
        });
    }
}

//signup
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
