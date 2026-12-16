const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const products = [
    { id: 1, name: "Wireless Bluetooth Headphones", price: 59.99 },
    { id: 2, name: "Mechanical Gaming Keyboard", price: 74.99 },
    { id: 3, name: "Ergonomic Wireless Mouse", price: 29.99 },
    { id: 4, name: "27-Inch 4K Monitor", price: 279.99 },
    { id: 5, name: "USB-C Multiport Hub", price: 34.99 }
];

// Serves the HTML page
app.use(express.static(path.join(__dirname, "public")));

// The only API route
app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});