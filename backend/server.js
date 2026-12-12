const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const leaveRoutes = require("./routes/leaveRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Database health check
app.get("/api/health", (req, res) => {
    db.query("SELECT 1", (error) => {
        if (error) {
            console.error("Database health check failed:", error.message);
            return res.status(503).json({
                status: "ERROR",
                database: "disconnected"
            });
        }

        res.status(200).json({
            status: "OK",
            database: "connected"
        });
    });
});

// Authentication APIs
app.use("/api/auth", authRoutes);

// Leave management APIs
app.use("/api", leaveRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
