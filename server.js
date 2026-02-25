const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config(); // Load .env file

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API 🚀");
});

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email required" });
  }

  res.json({ message: `Hello ${name}!` });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.send(`User ${id} profile`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});