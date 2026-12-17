import "dotenv/config";
import express from "express";
import connectDB from "#config/db.js";
import cookieParser from "cookie-parser";

// Admin Routes
import adminUserRoutes from "#routes/admin/users.route.js";
import adminProductRoutes from "#routes/admin/product.routes.js";
import adminCategoryRoutes from "#routes/admin/category.routes.js";

// Client (Storefront) Routes

import clientUserRoutes from "#routes/client/users.route.js";
import auth from "#routes/client/auth.route.js"
import productRoutes from "#routes/client/product.route.js";
import categoryRoutes from "#routes/client/category.route.js";
import addressRoutes from "#routes/client/address.route.js"
import orderRoutes from "#routes/client/order.route.js"
import WishlistRoute from "#routes/client/whishlist.route.js";
import reviewRoute from "#routes/client/review.route.js"

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("hello from express");
});

// Mount Admin APIs (/api/admin/...)
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/admin/category", adminCategoryRoutes);

// Mount Client APIs (/api/client/...)
app.use("/api/user", clientUserRoutes);
app.use("/api/auth", auth);
app.use("/api", productRoutes)
app.use("/api", categoryRoutes)
app.use("/api/address", addressRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/whishlist", WishlistRoute)
app.use("/api/review", reviewRoute)

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
