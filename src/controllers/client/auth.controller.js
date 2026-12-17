import mongoose from "mongoose";
import User from "../../models/users.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { rateLimit } from "express-rate-limit";


export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    limit: 5,
    message: {
        success: false,
        message: "Too many login attempts from this IP, please try again after 15 minutes"
    },
    skipSuccessfulRequests: true
});


export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({
            email
        })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User Does Not Exist"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }


        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )


        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })




        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to Login",
        });
    }
}




export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Logout failed"
        });
    }
}