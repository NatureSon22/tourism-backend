import "dotenv/config";

import app, { db } from "./config/app.js";
import router from "./routes/router.js"; 

// Get port from environment or use default
const PORT = process.env.PORT || 3000;

async function startServer() {
  // Start listening for requests
  const server = app.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log("SERVER STARTED SUCCESSFULLY");
    console.log("=".repeat(50));
    console.log(`Local:    http://localhost:${PORT}`);
    console.log("=".repeat(50));
  });

  process.once("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down gracefully...");
    server.close(() => {
      console.log("HTTP server closed.");
      db.close();
      process.exit(0);
    });
  });

  process.once("SIGINT", () => {
    console.log("SIGINT received. Shutting down gracefully...");
    server.close(() => {
      console.log("HTTP server closed.");
      db.close();
      process.exit(0);
    });
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
