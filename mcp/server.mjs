import { readdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const workspaceRoot = process.cwd();

const server = new McpServer({
  name: "gff-ufh-qa-mcp",
  version: "1.0.0"
});

async function walk(dir, matcher, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (["node_modules", "playwright-report", "test-results", ".git"].includes(entry.name)) {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await walk(fullPath, matcher, files);
      continue;
    }

    if (matcher(fullPath)) {
      files.push(path.relative(workspaceRoot, fullPath).replaceAll("\\", "/"));
    }
  }

  return files;
}

function runProcess(command, args = []) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: workspaceRoot,
      shell: false,
      windowsHide: true,
      env: process.env
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", reject);

    child.on("close", (code) => {
      resolve({ code: code ?? 0, stdout, stderr });
    });
  });
}

server.tool(
  "list_playwright_specs",
  "List Playwright spec files under tests/",
  {
    folder: z.string().optional().default("tests"),
    limit: z.number().int().min(1).max(200).optional().default(100)
  },
  async ({ folder, limit }) => {
    const target = path.join(workspaceRoot, folder);
    const specs = await walk(target, (file) => file.endsWith(".spec.js"));
    const items = specs.slice(0, limit);

    return {
      content: [
        {
          type: "text",
          text: items.length
            ? items.join("\n")
            : `No spec files found in ${folder}.`
        }
      ]
    };
  }
);

server.tool(
  "run_playwright",
  "Run Playwright tests for a file/folder with optional grep",
  {
    target: z.string().optional(),
    grep: z.string().optional(),
    headed: z.boolean().optional().default(false)
  },
  async ({ target, grep, headed }) => {
    const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
    const args = ["playwright", "test"];

    if (target) args.push(target);
    if (grep) args.push("--grep", grep);
    if (headed) args.push("--headed");

    const { code, stdout, stderr } = await runProcess(npxCmd, args);
    const output = [stdout, stderr].filter(Boolean).join("\n").trim();
    const clipped = output.length > 12000 ? `${output.slice(0, 12000)}\n...<truncated>` : output;

    return {
      content: [
        {
          type: "text",
          text: `Command: ${npxCmd} ${args.join(" ")}\nExit code: ${code}\n\n${clipped || "(no output)"}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
