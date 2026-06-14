import express from "express";
import { addProduct, deleteProductById, getProductById, getProducts, updateProductById } from "../Controllers/product.js";

const router = express.Router();

// Add Product
router.post("/add", addProduct);

// Get All Products
router.get("/all",getProducts)

// Get Product by Id
router.get("/:id",getProductById);

// update product by id
router.put("/:id",updateProductById);

// delete product by id
router.delete("/:id",deleteProductById)

export default router;
