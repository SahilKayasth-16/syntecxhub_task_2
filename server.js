const express = require("express");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const auth = require("./middleware/authMiddleware");

dotenv.config();

connectdb();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running successfully.")
});

app.use("/api/users", userRoutes);

app.listen(3001, () => {
    console.log("Server is running on port 3001.");
});