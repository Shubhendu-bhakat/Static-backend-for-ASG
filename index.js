// server.js
const express = require("express");
const app = express();

// Middleware to log for every request
app.use((req, res, next) => {
  console.log("Hi from the server");
  next();
});

// Default route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Start the server
app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
