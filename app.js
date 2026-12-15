import express from "express";
import connectDB from "./src/config/db.js"
import userRoutes from "./src/routes/users.routes.js"



const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000


connectDB();
console.log("Mongo URI:", process.env.MONGO_URI);

app.get("/", (req, res) => {
    res.send('hello from express')
})


app.use("/api/users", userRoutes);

app.listen(PORT, () => {
    console.log(`server is listining on ${PORT}`)
})