const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Set EJS
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Form Submission
app.post("/submit", (req, res) => {

    const { name, email, phone, course } = req.body;

    res.render("success", {
        name,
        email,
        phone,
        course
    });

});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});