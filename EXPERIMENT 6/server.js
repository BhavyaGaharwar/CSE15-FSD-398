
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Home route
app.get("/", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "home.html"), (err, data) => {
        if (err) {
            res.status(500).send("Error loading home page");
        } else {
            res.send(data.toString());
        }
    });
});

// About route
app.get("/about", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "about.html"), (err, data) => {
        if (err) {
            res.status(500).send("Error loading about page");
        } else {
            res.send(data.toString());
        }
    });
});

// Contact route
app.get("/contact", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "contact.html"), (err, data) => {
        if (err) {
            res.status(500).send("Error loading contact page");
        } else {
            res.send(data.toString());
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
