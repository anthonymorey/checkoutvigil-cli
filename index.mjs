#!/usr/bin/env node
const BASE_URL = (process.env.API_BASE_URL || "https://checkoutvigil.com").replace(/\/+$/, "");
const API_KEY = process.env.CHECKOUTVIGIL_API_KEY || process.env.API_KEY || "";
const COMMANDS = {
  "health": {
    "method": "GET",
    "path": "/healthz",
    "desc": "Check live CheckoutVigil API health"
  },
  "sandbox": {
    "method": "POST",
    "path": "/v1/auth/sandbox",
    "desc": "Provision an instant trial workspace & Bearer key"
  },
  "monitors": {
    "method": "GET",
    "path": "/v1/vigil/monitors",
    "desc": "List active 24/7 hourly store watchdogs"
  },
  "scan": {
    "method": "POST",
    "path": "/v1/vigil/scan",
    "desc": "Trigger an instant storefront checkout & pixel scan (pass --url https://store.com)"
  }
};

function printHelp() {
  console.log("CheckoutVigil CLI & GitHub Action — https://checkoutvigil.com\n");
  console.log("Usage: node index.mjs <command> [--url <https://...>]\n");
  console.log("Commands:");
  for (const [k, v] of Object.entries(COMMANDS)) {
    console.log(`  ${k.padEnd(12)} ${v.method.padEnd(5)} ${v.path.padEnd(22)} ${v.desc}`);
  }
  console.log("\nEnvironment:");
  console.log("  CHECKOUTVIGIL_API_KEY   Bearer workspace key (from https://checkoutvigil.com)");
  console.log("  OpenAPI 3.1 Spec: https://checkoutvigil.com/openapi.json");
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  if (!cmd || cmd === "-h" || cmd === "--help" || !COMMANDS[cmd]) {
    printHelp();
    process.exit(cmd && cmd !== "-h" && cmd !== "--help" ? 1 : 0);
  }
  const spec = COMMANDS[cmd];
  const headers = { Accept: "application/json", "User-Agent": "checkoutvigil-cli/1.0" };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  let body;
  if (spec.method === "POST") {
    headers["Content-Type"] = "application/json";
    const payload = {};
    const urlIdx = args.indexOf("--url");
    if (urlIdx !== -1 && args[urlIdx + 1]) {
      payload.url = args[urlIdx + 1];
      payload.target_url = args[urlIdx + 1];
    }
    body = JSON.stringify(payload);
  }
  const res = await fetch(`${BASE_URL}${spec.path}`, { method: spec.method, headers, body });
  const text = await res.text();
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${text}`);
    process.exit(1);
  }
  try {
    console.log(JSON.stringify(JSON.parse(text), null, 2));
  } catch {
    console.log(text);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
