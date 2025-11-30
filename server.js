import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { register, login } from "./controllers/authController.js";
import connectDB from "./config/db.js";
import { getAllProducts, getProductById } from "./controllers/productController.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());    

connectDB();

app.post("/api/auth/register", (req, res) => {
        register(req, res);
});

app.post("/api/auth/login", (req, res) => {
    login(req, res);
});

app.get("/api/products", async (req, res) => {
    getAllProducts(req, res);
});

app.get("/api/products/:id", async (req, res) => {
    getProductById(req, res);       
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});







