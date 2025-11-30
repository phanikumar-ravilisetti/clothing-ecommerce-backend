import mongoose from "mongoose";
import Product from "./models/productModel.js";
import { products } from "./seedProducts.js";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Data Imported");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
