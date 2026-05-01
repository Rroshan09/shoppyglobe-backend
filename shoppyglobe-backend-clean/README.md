# 🚀 ShoppyGlobe Backend API

This is the backend REST API for the **ShoppyGlobe E-commerce Application**.  
It is built using **Node.js, Express.js, MongoDB Atlas, Mongoose, JWT Authentication, and bcryptjs**.

---

## 📌 Features

- 🔐 User Registration & Login
- 🔑 JWT Authentication
- 🛍️ Fetch all products
- 📦 Fetch single product by ID
- 🛒 Add product to cart
- 🔄 Update cart quantity
- ❌ Delete cart item
- 🔒 Protected routes (Cart APIs)
- ✅ Input validation
- ⚠️ Error handling

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- ThunderClient

---

## 📁 Folder Structure

```txt
shoppyglobe-backend/
├── config/
│   └── db.js
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── Cart.js
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── cartRoutes.js
│   └── productRoutes.js
├── scripts/
│   └── seedProducts.js
├── screenshots/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js 

## 🔗 GitHub Repository

Project Link:  
https://github.com/Rroshan09/shoppyglobe-backend