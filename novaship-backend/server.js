require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const shipmentRoutes = require("./routes/shipments");
const contactRoutes = require("./routes/contact");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN;
app.use(cors({ origin: (!corsOrigin || corsOrigin === "*") ? "*" : corsOrigin.split(",") }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/shipments", shipmentRoutes);
app.use("/api/contact", contactRoutes);

// Catch-all error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Unexpected server error." });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`NovaShip Express API running on port ${PORT}`));
});
