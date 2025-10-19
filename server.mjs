import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable("x-powered-by");

// serve static
app.use(
  express.static(path.join(__dirname, "public"), {
    index: "index.html",
    maxAge: "1h",
  })
);

// dynamic config (front-end can read env here)
app.get("/config.js", (_req, res) => {
  const DASHBOARD_URL = process.env.DASHBOARD_URL || ""; // leave blank to use local pages
  res
    .type("application/javascript")
    .send(
      `window.ARKF_CONFIG = Object.freeze({ DASHBOARD_URL: ${JSON.stringify(
        DASHBOARD_URL
      )} });`
    );
});

// very simple health
app.get("/healthz", (_req, res) => res.status(200).send("ok"));

// SPA-ish fallback to landing
app.get("*", (_req, res) =>
  res.sendFile(path.join(__dirname, "public/index.html"))
);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`ARKF landing listening on :${PORT}`));
