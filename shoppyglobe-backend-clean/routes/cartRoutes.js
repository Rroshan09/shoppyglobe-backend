const express = require("express");
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET /cart - Fetch logged-in user's cart items
router.get("/", protect, async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.user.id }).populate("product");

    res.status(200).json({
      success: true,
      count: cartItems.length,
      cartItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cart items",
      error: error.message
    });
  }
});

// POST /cart - Add product to cart
router.post("/", protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Product ID and quantity are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format"
      });
    }

    if (Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (Number(quantity) > product.stockQuantity) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity is greater than available stock"
      });
    }

    let cartItem = await Cart.findOne({
      user: req.user.id,
      product: productId
    });

    if (cartItem) {
      const updatedQuantity = cartItem.quantity + Number(quantity);

      if (updatedQuantity > product.stockQuantity) {
        return res.status(400).json({
          success: false,
          message: "Total cart quantity exceeds available stock"
        });
      }

      cartItem.quantity = updatedQuantity;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        user: req.user.id,
        product: productId,
        quantity: Number(quantity)
      });
    }

    const populatedCartItem = await Cart.findById(cartItem._id).populate("product");

    res.status(201).json({
      success: true,
      message: "Product added to cart successfully",
      cartItem: populatedCartItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add product to cart",
      error: error.message
    });
  }
});

// PUT /cart/:id - Update cart item quantity
router.put("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cart item ID format"
      });
    }

    if (!quantity || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid quantity is required"
      });
    }

    const cartItem = await Cart.findOne({
      _id: id,
      user: req.user.id
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found"
      });
    }

    const product = await Product.findById(cartItem.product);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product related to this cart item not found"
      });
    }

    if (Number(quantity) > product.stockQuantity) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity is greater than available stock"
      });
    }

    cartItem.quantity = Number(quantity);
    await cartItem.save();

    const updatedCartItem = await Cart.findById(cartItem._id).populate("product");

    res.status(200).json({
      success: true,
      message: "Cart item updated successfully",
      cartItem: updatedCartItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update cart item",
      error: error.message
    });
  }
});

// DELETE /cart/:id - Remove product from cart
router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cart item ID format"
      });
    }

    const deletedCartItem = await Cart.findOneAndDelete({
      _id: id,
      user: req.user.id
    });

    if (!deletedCartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Cart item deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete cart item",
      error: error.message
    });
  }
});

module.exports = router;
