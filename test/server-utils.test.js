const { describe, it, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");

const {
  normalizeRequestPath,
  extractOutputText,
  loadLocalEnv,
  readApiKey
} = require("../lib/server-utils");

describe("normalizeRequestPath", () => {
  it("should return index.html for root path", () => {
    assert.equal(normalizeRequestPath("/"), "index.html");
  });

  it("should strip leading slashes", () => {
    assert.equal(normalizeRequestPath("/styles.css"), "styles.css");
    assert.equal(normalizeRequestPath("///app.js"), "app.js");
  });

  it("should reject paths with ..", () => {
    assert.equal(normalizeRequestPath("/../secret"), "");
    assert.equal(normalizeRequestPath("/foo/../bar"), "");
  });

  it("should decode percent-encoded paths", () => {
    assert.equal(normalizeRequestPath("/%ED%8C%8C%EC%9D%BC.html"), "파일.html");
  });

  it("should handle nested paths", () => {
    assert.equal(normalizeRequestPath("/lib/app-utils.js"), "lib/app-utils.js");
  });

  it("should handle paths without leading slash", () => {
    assert.equal(normalizeRequestPath("app.js"), "app.js");
  });
});

describe("extractOutputText", () => {
  it("should extract text from valid OpenAI response", () => {
    const response = {
      output: [
        {
          content: [
            { type: "output_text", text: '{"reply":"hello"}' }
          ]
        }
      ]
    };
    assert.equal(extractOutputText(response), '{"reply":"hello"}');
  });

  it("should return empty string when no output_text content", () => {
    const response = {
      output: [
        {
          content: [
            { type: "other", text: "ignored" }
          ]
        }
      ]
    };
    assert.equal(extractOutputText(response), "");
  });

  it("should return empty string for empty output array", () => {
    assert.equal(extractOutputText({ output: [] }), "");
  });

  it("should return empty string when output is undefined", () => {
    assert.equal(extractOutputText({}), "");
  });

  it("should handle items without content array", () => {
    const response = { output: [{ role: "assistant" }] };
    assert.equal(extractOutputText(response), "");
  });

  it("should find output_text among multiple content items", () => {
    const response = {
      output: [
        {
          content: [
            { type: "input_text", text: "ignored" },
            { type: "output_text", text: "found" }
          ]
        }
      ]
    };
    assert.equal(extractOutputText(response), "found");
  });
});

describe("loadLocalEnv", () => {
  let tmpDir;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "planerai-test-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    delete process.env.TEST_LOAD_VAR;
    delete process.env.ANOTHER_VAR;
  });

  it("should load variables from .env file", () => {
    fs.writeFileSync(path.join(tmpDir, ".env"), "TEST_LOAD_VAR=hello_world\n");
    loadLocalEnv(tmpDir);
    assert.equal(process.env.TEST_LOAD_VAR, "hello_world");
  });

  it("should not overwrite existing env vars", () => {
    process.env.TEST_LOAD_VAR = "original";
    fs.writeFileSync(path.join(tmpDir, ".env"), "TEST_LOAD_VAR=overwritten\n");
    loadLocalEnv(tmpDir);
    assert.equal(process.env.TEST_LOAD_VAR, "original");
  });

  it("should strip quotes from values", () => {
    fs.writeFileSync(path.join(tmpDir, ".env"), 'ANOTHER_VAR="quoted_value"\n');
    loadLocalEnv(tmpDir);
    assert.equal(process.env.ANOTHER_VAR, "quoted_value");
  });

  it("should handle missing .env file gracefully", () => {
    assert.doesNotThrow(() => loadLocalEnv(tmpDir));
  });

  it("should skip lines that do not match the pattern", () => {
    fs.writeFileSync(path.join(tmpDir, ".env"), "# comment\n\nlowercase=ignored\nTEST_LOAD_VAR=works\n");
    loadLocalEnv(tmpDir);
    assert.equal(process.env.TEST_LOAD_VAR, "works");
    assert.equal(process.env.lowercase, undefined);
  });
});

describe("readApiKey", () => {
  let tmpDir;
  const savedKey = process.env.OPENAI_API_KEY;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "planerai-key-"));
    delete process.env.OPENAI_API_KEY;
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    if (savedKey) {
      process.env.OPENAI_API_KEY = savedKey;
    } else {
      delete process.env.OPENAI_API_KEY;
    }
  });

  it("should return env var if OPENAI_API_KEY is set", () => {
    process.env.OPENAI_API_KEY = "sk-envtest123";
    assert.equal(readApiKey(tmpDir), "sk-envtest123");
  });

  it("should read key from .env file", () => {
    fs.writeFileSync(path.join(tmpDir, ".env"), "OPENAI_API_KEY=sk-fromenvfile123\n");
    assert.equal(readApiKey(tmpDir), "sk-fromenvfile123");
  });

  it("should return empty string when no key found anywhere", () => {
    assert.equal(readApiKey(tmpDir), "");
  });

  it("should match sk- pattern in plain text files", () => {
    const parentDir = path.resolve(tmpDir, "..");
    const goalPath = path.join(parentDir, "goal.md");
    const hadGoal = fs.existsSync(goalPath);
    if (!hadGoal) {
      fs.writeFileSync(goalPath, "My key is sk-plaintext456 for testing\n");
    }
    const result = readApiKey(tmpDir);
    if (!hadGoal) fs.unlinkSync(goalPath);
    if (!hadGoal) {
      assert.equal(result, "sk-plaintext456");
    }
  });
});
