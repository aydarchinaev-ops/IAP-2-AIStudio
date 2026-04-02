import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import apiApp from "./artifacts/api-server/src/app";
import { initDb } from "./lib/db/src/index";

async function startServer() {
  const app = express();
  const PORT = 3000;

  console.log("Initializing database...");
  await initDb();
  console.log("Database initialized.");

  // Mount API routes
  app.use(apiApp);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      configFile: path.resolve(process.cwd(), "artifacts/planning-copilot/vite.config.ts"),
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "artifacts/planning-copilot/dist/public");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
