const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
loadLocalEnv();
const MODEL = process.env.OPENAI_MODEL || "gpt-5.2";

const ALLOWED_EXTENSIONS = new Set([".html", ".css", ".js"]);
const BLOCKED_FILES = new Set(["server.js", "run.bat"]);

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  let bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_WINDOW_MS) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(ip, bucket);
  }
  bucket.count += 1;
  return bucket.count > RATE_MAX_REQUESTS;
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

const planSchema = {
  type: "object",
  additionalProperties: false,
  required: ["reply", "needsClarification", "clarification", "plan"],
  properties: {
    reply: { type: "string" },
    needsClarification: { type: "boolean" },
    clarification: {
      anyOf: [
        { type: "null" },
        {
          type: "object",
          additionalProperties: false,
          required: ["field", "question", "inputType", "options"],
          properties: {
            field: { type: "string" },
            question: { type: "string" },
            inputType: { enum: ["text", "number", "time", "select"] },
            options: {
              type: "array",
              items: { type: "string" }
            }
          }
        }
      ]
    },
    plan: {
      anyOf: [
        { type: "null" },
        {
          type: "object",
          additionalProperties: false,
          required: ["title", "date", "assumptions", "warning", "events"],
          properties: {
            title: { type: "string" },
            date: { type: "string" },
            assumptions: {
              type: "array",
              items: { type: "string" }
            },
            warning: { type: "string" },
            events: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["start", "end", "title", "detail"],
                properties: {
                  start: { type: "integer", minimum: 0, maximum: 1439 },
                  end: { type: "integer", minimum: 0, maximum: 1439 },
                  title: { type: "string" },
                  detail: { type: "string" }
                }
              }
            }
          }
        }
      ]
    }
  }
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "POST" && url.pathname === "/api/plan") {
      const clientIp = req.socket.remoteAddress || "unknown";
      if (isRateLimited(clientIp)) {
        sendJSON(res, 429, { error: "Too many requests. Please try again later." });
        return;
      }
      await handlePlan(req, res);
      return;
    }

    if (req.method !== "GET") {
      send(res, 405, "Method not allowed", "text/plain; charset=utf-8");
      return;
    }

    const safePath = normalizeRequestPath(url.pathname);
    if (!safePath) {
      send(res, 403, "Forbidden", "text/plain; charset=utf-8");
      return;
    }

    const ext = path.extname(safePath);
    if (!ALLOWED_EXTENSIONS.has(ext) || BLOCKED_FILES.has(safePath)) {
      send(res, 403, "Forbidden", "text/plain; charset=utf-8");
      return;
    }

    const filePath = path.join(ROOT, safePath);
    if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
      send(res, 403, "Forbidden", "text/plain; charset=utf-8");
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        send(res, 404, "Not found", "text/plain; charset=utf-8");
        return;
      }
      send(res, 200, data, mimeTypes[ext] || "application/octet-stream");
    });
  } catch (error) {
    console.error("Unhandled request error:", error);
    sendJSON(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`PlenerAI is running at http://localhost:${PORT}`);
});

async function handlePlan(req, res) {
  const apiKey = readApiKey();
  if (!apiKey) {
    sendJSON(res, 500, { error: "No OpenAI API key found in goal.md." });
    return;
  }

  const body = await readBody(req);
  let input;
  try {
    input = JSON.parse(body || "{}");
  } catch {
    sendJSON(res, 400, { error: "Invalid JSON in request body." });
    return;
  }

  if (typeof input.request !== "string" || !input.request.trim()) {
    sendJSON(res, 400, { error: "A non-empty 'request' string is required." });
    return;
  }
  if (input.language && input.language !== "ko" && input.language !== "en") {
    sendJSON(res, 400, { error: "Language must be 'ko' or 'en'." });
    return;
  }
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: [
                "You are PlenerAI, a practical planning assistant.",
                "Create realistic daily plans with fixed-time anchors, preparation time, travel time, and buffers.",
                "When a preparation task such as showering or getting ready is mentioned without a later location, schedule it before the first departure.",
                "Do not invent important missing details. Ask exactly one clarifying question when required.",
                "If a usable plan is returned, needsClarification must be false and clarification must be null.",
                "If needsClarification is true, plan must be null.",
                "Do not ask for multiple values in a single numeric clarification question.",
                "Use remembered calendar and memory context only when relevant; ask before relying on uncertain context.",
                "Times must be minutes after midnight in the user's local day. Keep events chronological.",
                "Respond in Korean when language is ko. Respond in English when language is en."
              ].join(" ")
            }
          ]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: JSON.stringify({
                currentDate: new Date().toISOString().slice(0, 10),
                request: input.request,
                answers: input.answers || {},
                language: input.language || "ko",
                memory: input.memory || {},
                savedPlans: input.savedPlans || []
              })
            }
          ]
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "plenerai_plan",
          strict: true,
          schema: planSchema
        }
      }
    })
  });

  const json = await response.json();
  if (!response.ok) {
    sendJSON(res, response.status, { error: json.error?.message || "OpenAI request failed." });
    return;
  }

  const outputText = json.output_text || extractOutputText(json);
  if (!outputText) {
    sendJSON(res, 502, { error: "OpenAI response did not include structured text." });
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(outputText);
  } catch {
    sendJSON(res, 502, { error: "OpenAI returned malformed JSON." });
    return;
  }
  sendJSON(res, 200, parsed);
}

function readApiKey() {
  if (process.env.OPENAI_API_KEY) return process.env.OPENAI_API_KEY;
  const fallbackFiles = [
    path.resolve(ROOT, ".env"),
    path.resolve(ROOT, "..", "goal.md"),
    path.resolve(ROOT, "..", "..", "바탕 화면", "goal.md")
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

function loadLocalEnv() {
  const envPath = path.resolve(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

function extractOutputText(response) {
  return response.output
    ?.flatMap((item) => item.content || [])
    ?.find((content) => content.type === "output_text")
    ?.text || "";
}

function normalizeRequestPath(pathname) {
  const clean = pathname === "/" ? "/index.html" : pathname;
  if (clean.includes("..") || clean.includes("%")) return "";
  return clean.replace(/^\/+/, "");
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy(new Error("Request body is too large."));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function sendJSON(res, status, data) {
  send(res, status, JSON.stringify(data), "application/json; charset=utf-8");
}

function send(res, status, body, contentType) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(body);
}
