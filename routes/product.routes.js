const express = require("express");

const router = express.Router();

const {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

const authSecurity = require("../security/auth.security");

router.get("/", authSecurity, getAllProducts);

router.post("/", authSecurity, createProduct);

router.put("/:id", authSecurity, updateProduct);

router.delete("/:id", authSecurity, deleteProduct);

module.exports = router;