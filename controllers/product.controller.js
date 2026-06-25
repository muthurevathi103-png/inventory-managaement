const products = require("../models/product.model");

// Get All Products

const getAllProducts = (req, res) => {

    if (products.length === 0) {
        return res.status(200).json({
            message: "No Products Found"
        });
    }

    res.status(200).json(products);
};

// Create Product

const createProduct = (req, res) => {

    const { title, quantity, price } = req.body;

    const productExists = products.find(
        product => product.title.toLowerCase() === title.toLowerCase()
    );

    if (productExists) {
        return res.status(400).json({
            message: "Product Already Exists"
        });
    }

    const newProduct = {
        id: Date.now(), // Unique ID
        title,
        quantity,
        price
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product Added Successfully",
        product: newProduct
    });
};

// Update Product

const updateProduct = (req, res) => {

    const product = products.find(
        item => item.id == req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product Not Found"
        });
    }

    const { title, quantity, price } = req.body;

    product.title = title || product.title;
    product.quantity = quantity ?? product.quantity;
    product.price = price ?? product.price;

    res.status(200).json({
        message: "Product Updated Successfully",
        product
    });
};

// Delete Product

const deleteProduct = (req, res) => {

    const productIndex = products.findIndex(
        item => item.id == req.params.id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product Not Found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product Deleted Successfully",
        product: deletedProduct[0]
    });
};

module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
};