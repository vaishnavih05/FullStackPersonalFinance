const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://financeflow-six-theta.vercel.app"
    ]
}));

app.use(express.json());

// Authentication
app.use("/api/auth", require("./routes/authRoutes"));

// Financial operations
app.use("/api/finance", require("./routes/financeRoutes"));

// API status
app.get("/", (req, res) => {
    res.send("FinanceFlow API is running successfully!");
});

// MongoDB connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`FinanceFlow Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    });