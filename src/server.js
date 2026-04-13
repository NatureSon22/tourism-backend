import "dotenv/config";
import http from "http";
import app, { db } from "./config/app.js";
import router from "./routes/router.js";
import { initSocket } from "./util/socket.js";

const PORT = process.env.PORT;

async function startServer() {
  const httpServer = http.createServer(app);

  initSocket(httpServer, db);
  // Start listening for requests
  const server = httpServer.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log("SERVER STARTED SUCCESSFULLY");
    console.log("=".repeat(50));
    console.log(`Local:    http://localhost:${PORT}`);
    console.log("=".repeat(50));
  });

  process.once("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down gracefully...");
    server.close(() => {
      console.log("HTTP & Socket server closed.");
      db.close();
      process.exit(0);
    });
  });

  process.once("SIGINT", () => {
    console.log("SIGINT received. Shutting down gracefully...");
    server.close(() => {
      console.log("HTTP & Socket server closed.");
      db.close();
      process.exit(0);
    });
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
