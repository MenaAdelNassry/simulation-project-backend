const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
require("dotenv").config();

const app = express();
const SimulationReport = require("./models/SimulationReport");

// 1. Middlewares
app.use(cors());
app.use(express.json());

// 2. Routes
app.use("/api/simulate", require("./routes/simulation"));

// 4. Global Error Handling
app.use((err, req, res, next) => {
    console.error("Global Error Logger:", err.stack); 

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

const PORT = process.env.PORT || 5000;

// 4. The "Grand Opening" Logic
const startServer = async () => {
  try {
    console.log("⏳ Connecting to SQL Server...");

    // Authenticate checks the connection, Sync handles the tables
    await sequelize.authenticate();
    console.log("✅ Connection has been established successfully.");

    await sequelize.sync({ force: true });
    console.log("✅ SQL Server Tables Synced!");

    // Only start the server if the DB is ready
    app.listen(PORT, () => {
      console.log(`🚀 Server is flying on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Unable to start the server:", error);
    // Exit the process if the DB fails to connect
    process.exit(1);
  }
};

startServer();
