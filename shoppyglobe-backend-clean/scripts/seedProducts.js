const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Product = require("../models/Product");

dotenv.config();
connectDB();

const products = [
  {
    name: "iPhone 15",
    price: 69999,
    description: "Apple smartphone with excellent camera and performance.",
    stockQuantity: 10
  },
  {
    name: "Samsung Galaxy S24",
    price: 74999,
    description: "Premium Android phone with AMOLED display.",
    stockQuantity: 12
  },
  {
    name: "Sony Wireless Headphones",
    price: 8999,
    description: "Wireless headphones with clear sound quality.",
    stockQuantity: 20
  },
  {
    name: "Nike Running Shoes",
    price: 4999,
    description: "Comfortable shoes for running and daily use.",
    stockQuantity: 25
  },
  {
    name: "Dell Inspiron Laptop",
    price: 55999,
    description: "Powerful laptop suitable for study, coding and office work.",
    stockQuantity: 8
  }
];

const seedProducts = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products inserted successfully");
    process.exit();
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exit(1);
  }
};

seedProducts();
