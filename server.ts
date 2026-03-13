import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import AdmZip from "adm-zip";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API: Download Project Source Code as ZIP
  app.get("/api/download-source", (req, res) => {
    try {
      const zip = new AdmZip();
      const rootDir = process.cwd();
      
      // Add files and folders, excluding node_modules and dist
      const files = fs.readdirSync(rootDir);
      files.forEach(file => {
        const fullPath = path.join(rootDir, file);
        const stats = fs.statSync(fullPath);
        
        if (file === 'node_modules' || file === 'dist' || file === '.git') {
          return;
        }
        
        if (stats.isDirectory()) {
          zip.addLocalFolder(fullPath, file);
        } else {
          zip.addLocalFile(fullPath);
        }
      });

      const zipBuffer = zip.toBuffer();
      
      res.set({
        "Content-Type": "application/zip",
        "Content-Disposition": "attachment; filename=campus-job-platform-source.zip",
        "Content-Length": zipBuffer.length,
      });
      
      res.send(zipBuffer);
    } catch (error) {
      console.error("Download error:", error);
      res.status(500).send("Failed to generate download");
    }
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
