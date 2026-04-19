import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";
import { getDb } from "./database.js";
import { createApp } from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

await mkdir(path.resolve(__dirname, `../${config.uploadDir}`), { recursive: true });
await getDb();

const app = createApp();

app.listen(config.port, config.host, () => {
  console.log(`Backend API listening on http://${config.host}:${config.port}`);
});
