# ShoppyGlobe Backend API

This is the backend REST API for the ShoppyGlobe e-commerce project. It is built using Node.js, Express.js, MongoDB, Mongoose, JWT authentication, and bcrypt password hashing.

## Features

- User registration
- User login
- JWT-based authentication
- Get all products from MongoDB
- Get single product by ID
- Add product to cart
- Update cart item quantity
- Delete cart item
- Protected cart routes
- Input validation
- Error handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- ThunderClient

## Folder Structure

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
```

## Installation

```bash
npm install
```

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shoppyglobe
JWT_SECRET=your_super_secret_key_here
```

## Run Project

```bash
npm run dev
```

Expected output:

```txt
MongoDB connected: 127.0.0.1
Server running on port 5000
```

## Insert Sample Products

```bash
npm run seed
```

## API Endpoints

### Auth Routes

| Method | URL | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login user and return JWT token |

### Product Routes

| Method | URL | Description |
|---|---|---|
| GET | `/products` | Fetch all products |
| GET | `/products/:id` | Fetch single product by ID |

### Cart Routes

These routes require JWT token in Headers.

```txt
Authorization: Bearer your_token_here
```

| Method | URL | Description |
|---|---|---|
| GET | `/cart` | Fetch logged-in user's cart |
| POST | `/cart` | Add product to cart |
| PUT | `/cart/:id` | Update cart item quantity |
| DELETE | `/cart/:id` | Delete cart item |

## ThunderClient Testing

### Register User

POST `http://localhost:5000/register`

```json
{
  "name": "Ritesh",
  "email": "ritesh@example.com",
  "password": "123456"
}
```

### Login User

POST `http://localhost:5000/login`

```json
{
  "email": "ritesh@example.com",
  "password": "123456"
}
```

Copy the token from response.

### Get All Products

GET `http://localhost:5000/products`

### Get Product by ID

GET `http://localhost:5000/products/product_id_here`

### Add Product to Cart

POST `http://localhost:5000/cart`

Headers:

```txt
Authorization: Bearer your_token_here
```

Body:

```json
{
  "productId": "product_id_here",
  "quantity": 2
}
```

### Update Cart Item

PUT `http://localhost:5000/cart/cart_item_id_here`

Headers:

```txt
Authorization: Bearer your_token_here
```

Body:

```json
{
  "quantity": 4
}
```

### Delete Cart Item

DELETE `http://localhost:5000/cart/cart_item_id_here`

Headers:

```txt
Authorization: Bearer your_token_here
```

## Screenshots Required for Submission

Add screenshots inside the `screenshots` folder:

1. MongoDB products collection
2. MongoDB users collection
3. MongoDB cart collection
4. ThunderClient POST `/register`
5. ThunderClient POST `/login`
6. ThunderClient GET `/products`
7. ThunderClient GET `/products/:id`
8. ThunderClient POST `/cart`
9. ThunderClient PUT `/cart/:id`
10. ThunderClient DELETE `/cart/:id`

## Notes

- Do not upload `node_modules` to GitHub.
- Keep `.env` private. Upload `.env.example` instead.
