import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable("x-powered-by");
app.use(express.static(path.join(__dirname, "public"), { index: "index.html", maxAge: "1h" }));

// default to index.html
app.get("*", (_, res) => res.sendFile(path.join(__dirname, "public/index.html")));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`ARKF landing listening on :${PORT}`));

app.get('/config.js', (_req, res) => {
  const DASHBOARD_URL = process.env.DASHBOARD_URL || "";
  res.type('application/javascript').send(
    `window.ARKF_CONFIG = Object.freeze({ DASHBOARD_URL: ${JSON.stringify(DASHBOARD_URL)} });`
  );
});
