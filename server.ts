import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { connectDB } from "./server/db";
import apiRouter from "./server/routes";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Parse JSON and URL-encoded request bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Establish Database connection (MongoDB Atlas vs Local JSON Storage)
  await connectDB();

  // Serve API Routes first
  app.use("/api", apiRouter);

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Integrate Vite dev middleware for rapid compilation and hot serving in development
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Loading Vite in middleware mode for Development...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("📦 Running in Production mode. Serving static built assets...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static client assets
    app.use(express.static(distPath));
    
    // Catch-all to support SPA React routing (routes index.html back for non-API calls)
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌍 ShopSphere Server running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("❌ Fatal error during server startup:", error);
});
