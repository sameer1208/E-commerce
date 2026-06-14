import { Products } from "../Models/Product.js";

// add product
export const addProduct = async (req, res) => {
  const { title, description, price, category, qty, imgSrc, createdAt } =
    req.body;
  try {
    let product = await Products.create({
      title,
      description,
      price,
      category,
      qty,
      imgSrc,
      createdAt,
    });
    return res.json({ message: "Product added successfully", success: true,product });
  } catch (error) {
    return res.json({ message: error.message });
  }
};

// get products
export const getProducts = async (req, res) => {
  let products = await Products.find().sort({ createdAt: -1 });
  return res.json({ message: "All products", products });
};

// get product by id
export const getProductById = async (req, res) => {
  const id = req.params.id;
  let product = await Products.findById(id);
  if (!product)
    return res.json({ message: "Product not exists", success: false });
  res.json({ message: "Product found", product, success: true });
};

// update product
export const updateProductById = async (req, res) => {
  const id = req.params.id;
  const product = await Products.findByIdAndUpdate(id, req.body, { new: true });
  if (!product)
    return res.json({ message: "Product not exists", success: false });
  return res.json({ message: "Product updated successfully", product });
};

// delete product by id
export const deleteProductById = async (req, res) => {
  const id = req.params.id;
  let product = await Products.findByIdAndDelete(id);
  if (!product) return res.json({ message: "Product not found" });
  return res.json({
    message: "Product deleted successfully",
    product,
    success: true,
  });
};
