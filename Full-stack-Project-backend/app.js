const express = require('express')
const app = express();
const upload = require('./upload.js')
require('dotenv').config()
const dbConnect = require("./db/dbconnect.js")
const { handleGetAll, handlePostItem,handleEditItem } = require('./controllers/controller.js')
const { handleGetAllBikes, handlePostBike } = require('./controllers/bikeController.js')
const { handleGetAllProducts, handleGetProductById, handlePostAllProducts, handleEditAllProducts, handleDeleteAllProducts} = require('./controllers/allProducts.js')
const { handleGetBuyBike,handleGetBuyBikeById,handlePostBuyBike,handleEditBuyBike,handleDeleteBuyBike} = require('./controllers/Buybike.js')
const { handleRegister,handleLogin} = require('./controllers/auth.js')
const { getCart, addToCart, removeFromCart, getWishlist, addToWishlist, removeFromWishlist } = require('./controllers/cartWishlist.js')
const { handleGetRentBike,handleGetRentBikeById,handleAddRentBike,handleUpdateRentBike,handleDeleteRentBike } = require('./controllers/RentBike.js')
const { getOffers, getOfferById, createOffer, updateOffer, deleteOffer } = require('./controllers/offers.js')
const { getAboutUs, updateAboutUs } = require('./controllers/aboutUs.js')
const { getContactInfo, submitContactForm, getMessages, markAsRead } = require('./controllers/contact.js')
const cors = require('cors')
const dns = require('node:dns/promises');
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dbConnect();
app.use(express.json())

const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
    : ['http://localhost:5173', 'http://localhost:3000']

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (mobile apps, curl, Postman)
        if (!origin) return callback(null, true)

        // Allow localhost
        if (origin.startsWith('http://localhost')) return callback(null, true)

        // Allow ALL vercel.app domains (covers preview + production deployments)
        if (origin.endsWith('.vercel.app')) return callback(null, true)

        // Allow explicitly listed origins
        if (allowedOrigins.includes(origin)) return callback(null, true)

        return callback(new Error(`CORS blocked: ${origin}`))
    },
    credentials: true,
}))

app.use('/uploads',express.static('uploads'))

app.get("/", (req, res) => {
    res.send("Home Page")
})

// Menu routes
app.get("/api/products", handleGetAll)
app.post("/api/products", handlePostItem)
app.patch("/api/products/:id",handleEditItem)

// Bike routes
app.get("/api/bikes", handleGetAllBikes)
app.post("/api/bikes", handlePostBike)

//AllProducts routes
app.get('/api/allProducts', handleGetAllProducts)
app.get('/api/allProducts/:id', handleGetProductById)
app.post('/api/allProducts',upload.single('image'), handlePostAllProducts)
app.patch('/api/allProducts/:id', upload.single('image'), handleEditAllProducts)
app.delete('/api/allProducts/:id', handleDeleteAllProducts)


//BuyBike routes 

app.get('/api/buybike',handleGetBuyBike)
app.get('/api/buybike/:id',handleGetBuyBikeById)
app.post('/api/buybike',upload.single('image'),handlePostBuyBike)
app.patch('/api/buybike/:id',upload.single('image'),handleEditBuyBike)
app.delete('/api/buybike/:id',handleDeleteBuyBike)


//RentBike routes
app.get('/api/rentbike', handleGetRentBike)
app.get('/api/rentbike/:id', handleGetRentBikeById)
app.post('/api/rentbike', upload.single('image'), handleAddRentBike)
app.patch('/api/rentbike/:id', upload.single('image'), handleUpdateRentBike)
app.delete('/api/rentbike/:id', handleDeleteRentBike)


//Login Register routes
app.post('/api/auth/register', handleRegister)
app.post('/api/auth/login', handleLogin)

// Cart routes
app.get('/api/cart', getCart)
app.post('/api/cart', addToCart)
app.delete('/api/cart/:productId', removeFromCart)

// Wishlist routes
app.get('/api/wishlist', getWishlist)
app.post('/api/wishlist', addToWishlist)
app.delete('/api/wishlist/:productId', removeFromWishlist)

// Offers routes
app.get('/api/offers', getOffers)
app.get('/api/offers/:id', getOfferById)
app.post('/api/offers', createOffer)
app.patch('/api/offers/:id', updateOffer)
app.delete('/api/offers/:id', deleteOffer)

// About Us routes
app.get('/api/aboutus', getAboutUs)
app.patch('/api/aboutus', updateAboutUs)

// Contact routes
app.get('/api/contact/info', getContactInfo)
app.post('/api/contact', submitContactForm)
app.get('/api/contact/messages', getMessages)
app.patch('/api/contact/messages/:id/read', markAsRead)

app.listen(process.env.PORT, () => {
    console.log(`your Port is running at ${process.env.PORT}`);
})
