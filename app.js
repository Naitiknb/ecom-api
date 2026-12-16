import "dotenv/config";
import express from "express";
import connectDB from "#config/db.js";

// Admin Routes
import adminUserRoutes from "#routes/admin/users.route.js";
import adminProductRoutes from "#routes/admin/product.routes.js";
import adminCategoryRoutes from "#routes/admin/category.routes.js";

// Client (Storefront) Routes

import clientUserRoutes from "#routes/client/users.route.js";


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("hello from express");
});

// Mount Admin APIs (/api/admin/...)
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/admin/categories", adminCategoryRoutes);

// Mount Client APIs (/api/client/...)
app.use("/api/client/user", clientUserRoutes);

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
