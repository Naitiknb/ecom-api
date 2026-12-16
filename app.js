import express from "express";
import connectDB from "#config/db.js";
import userRoutes from "#routes/admin/users.route.js";
import productRoutes from "#routes/admin/product.routes.js";
import categoryRoutes from "#routes/admin/category.routes.js";


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000




app.get("/", (req, res) => {
    res.send('hello from express')
})


app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes)
app.use("/api/categories", categoryRoutes);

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