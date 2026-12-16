import mongoose from "mongoose";
import User from "../../models/users.model.js";
import bcrypt from "bcryptjs";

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

//update profile
export const updateMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, email, phone } = req.body;

        // Build update object with only provided fields
        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (email !== undefined) updateData.email = email;
        if (phone !== undefined) updateData.phone = phone;

        // Check if any field is provided
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }

        // Check email uniqueness
        if (email) {
            const existingUser = await User.findOne({
                email,
                _id: { $ne: userId }
            });

            if (existingUser) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered"
                });
            }
        }

        // Update user
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to update profile"
        });
    }
};


//update password
export const updatePassword = async (req, res) => {


    try {
        const userId = req.user.id;
        const { oldPassword, newPassword } = req.body;


        const user = await User.findById(userId);


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        const isMatch = await bcrypt.compare(
            oldPassword,
            user.password
        );


        const hashedPassword = await bcrypt.hash(newPassword, 12);

        user.password = hashedPassword;

        await user.save();
        return res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}