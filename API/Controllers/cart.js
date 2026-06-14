import { Cart } from "../Models/Cart.js";

// add to cart
export const addToCart = async (req, res) => {
  const { productId, title, price, qty, imgSrc } = req.body;
  const userId = req.user.id;    // .id or ._id or req.user 

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  const itemIdx = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIdx > -1) {
    cart.items[itemIdx].qty += qty;
    cart.items[itemIdx].price += price * qty;
  } else {
    cart.items.push({ productId, title, price, qty, imgSrc });
  }

  await cart.save();
  res.json({ message: "Item to cart", cart });
};

// get user card
export const userCard = async (req, res) => {
  const userId = req.user;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    return res.json({ message: "Cart not found" });
  }
  return res.json({ message: "user cart", cart });
};

// remove product from card
export const removeProductFromCart = async (req, res) => {
  const productId = req.params.productId;
  const userId = req.user;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    return res.json({ message: "Cart not found" });
  }

  cart.items = cart.items.filter(
    (item) => item.productId.toString() != productId
  );

  await cart.save();
  return res.json({ message: "product removed from cart" });
};

// clear cart
export const clearCart = async (req, res) => {
  const userId = req.user;
  const cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ items: [] });
  }
  cart.items = [];
  await cart.save();
  return res.json({ message: "Cart cleared successfully" });
};

// decrease quantity from cart
export const decreaseProductQty = async (req, res) => {
  const { productId, qty } = req.body;
  const userId = req.user;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  const itemIdx = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIdx > -1) {
    const item = cart.items[itemIdx];
    if (item.qty > qty) {
      const pricePerUnit = item.price / item.qty;
      item.qty -= qty;
      item.price -= pricePerUnit * qty;
    } else {
      cart.items.splice(itemIdx, 1);
    }
  } else {
    return res.json({ message: "Invalid product id" });
  }

  await cart.save();
  res.json({ message: "Item quantity decreased", cart });
};
