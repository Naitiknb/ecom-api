import jwt from 'jsonwebtoken';



export const middleware = async (req, res, next) => {
    try {
        const token = req.cookies.token

        if (!token) {
            return res.status(401).json({
                message: "Please Login"
            })
        }
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
        req.user = verifyToken;
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
}


export const isAdmin = async (req, res, next) => {
    if (user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }
    next();
}