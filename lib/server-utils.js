const path = require("node:path");
const fs = require("node:fs");

function normalizeRequestPath(pathname) {
  const decoded = decodeURIComponent(pathname);
  const clean = decoded === "/" ? "/index.html" : decoded;
  if (clean.includes("..")) return "";
  return clean.replace(/^\/+/, "");
}

function extractOutputText(response) {
  return response.output
    ?.flatMap((item) => item.content || [])
    ?.find((content) => content.type === "output_text")
    ?.text || "";
}

function loadLocalEnv(rootDir) {
  const envPath = path.resolve(rootDir, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

function readApiKey(rootDir) {
  if (process.env.OPENAI_API_KEY) return process.env.OPENAI_API_KEY;
  const fallbackFiles = [
    path.resolve(rootDir, ".env"),
    path.resolve(rootDir, "..", "goal.md"),
    path.resolve(rootDir, "..", "..", "바탕 화면", "goal.md")
  ];
  for (const file of fallbackFiles) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const fromEnv = text.match(/OPENAI_API_KEY\s*=\s*(sk-[A-Za-z0-9_-]+)/)?.[1];
    const fromText = text.match(/sk-[A-Za-z0-9_-]+/)?.[0];
    if (fromEnv || fromText) return fromEnv || fromText;
  }
  return "";
}

module.exports = {
  normalizeRequestPath,
  extractOutputText,
  loadLocalEnv,
  readApiKey
};
