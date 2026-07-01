import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { spawn } from "child_process";
import path from "path";

const app = express();
const PORT = 3000;

// Setup subprocesses for development/execution
function startSubprocess(name: string, command: string, args: string[], cwd: string) {
  console.log(`[Orchestrator] Starting ${name}...`);
  const child = spawn(command, args, {
    cwd,
    shell: true,
    stdio: "inherit",
    env: { ...process.env, PORT: name === "backend" ? "5000" : undefined }
  });

  child.on("error", (err) => {
    console.error(`[Orchestrator] Failed to start ${name}:`, err);
  });

  child.on("exit", (code) => {
    console.log(`[Orchestrator] ${name} exited with code ${code}`);
  });

  return child;
}

// Start backend on 5000, admin on 3001, frontend on 3002
if (process.env.NODE_ENV === "production") {
  startSubprocess("backend", "npm", ["run", "start"], path.join(process.cwd(), "backend"));
  startSubprocess("frontend", "npm", ["run", "start", "--", "-p", "3002"], path.join(process.cwd(), "frontend"));
} else {
  startSubprocess("backend", "npm", ["run", "dev"], path.join(process.cwd(), "backend"));
  startSubprocess("admin", "npm", ["run", "dev", "--", "--port", "3001"], path.join(process.cwd(), "admin"));
  startSubprocess("frontend", "npm", ["run", "dev", "--", "-p", "3002"], path.join(process.cwd(), "frontend"));
}

// Gateway proxies
app.use(
  "/api",
  createProxyMiddleware({
    target: "http://localhost:5000",
    changeOrigin: true,
    ws: true,
    pathRewrite: (path, req) => {
      if (path.startsWith("/api")) return path;
      return `/api${path}`;
    },
    logLevel: "silent",
  })
);

app.use(
  "/uploads",
  createProxyMiddleware({
    target: "http://localhost:5000",
    changeOrigin: true,
    pathRewrite: (path, req) => {
      if (path.startsWith("/uploads")) return path;
      return `/uploads${path}`;
    },
    logLevel: "silent",
  })
);

if (process.env.NODE_ENV === "production") {
  // Serve built static admin SPA files in production
  app.use(
    "/admin",
    express.static(path.join(process.cwd(), "admin/dist"))
  );
  // Fallback to index.html for React SPA client-side routing
  app.get("/admin/*", (req, res) => {
    res.sendFile(path.join(process.cwd(), "admin/dist/index.html"));
  });
} else {
  // Proxy in development with prepending /admin path prefix
  app.use(
    "/admin",
    createProxyMiddleware({
      target: "http://localhost:3001",
      changeOrigin: true,
      ws: true,
      pathRewrite: (path, req) => {
        if (path.startsWith("/admin")) return path;
        return `/admin${path}`;
      },
      logLevel: "silent",
    })
  );
}

app.use(
  "/",
  createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
    ws: true,
    logLevel: "silent",
  })
);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`[Orchestrator] CMS Unified Gateway is listening on http://0.0.0.0:${PORT}`);
});
