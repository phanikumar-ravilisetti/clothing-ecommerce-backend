import Product from '../models/productModel.js';

export const getAllProducts = async (req, res) => {
    try {
    const allProducts = await Product.find({});
    res.json(allProducts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}   

export const getProductById = async (req, res) => {
    console.log("Received Request for Product ID:", req.params.id);
    try {
        const product = await Product.findById(req.params.id);  
        console.log("Fetching Product ID:", req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}   