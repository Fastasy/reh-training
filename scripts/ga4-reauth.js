/**
 * GA4 OAuth re-auth — refreshes the dashboard credentials.
 *
 * Starts a local server, opens the Google consent screen in your browser,
 * captures the redirect with the authorization code, exchanges it for
 * tokens, and prints the Vercel env-set commands.
 *
 * Usage: node scripts/ga4-reauth.js
 */

const { createServer } = require("node:http");
const { readFileSync, writeFileSync } = require("node:fs");
const { homedir } = require("node:os");
const { join } = require("node:path");
const { spawn } = require("node:child_process");

const SECRET_PATH = join(homedir(), ".config", "ga4", "client_secret.json");
const TOKEN_PATH = join(homedir(), ".config", "ga4", "token.json");

const raw = readFileSync(SECRET_PATH, "utf8");
const config = JSON.parse(raw).installed;

const SCOPES = [
  "https://www.googleapis.com/auth/analytics.readonly",
];

// ── Step 1: build the auth URL ────────────────────────────────────────
const params = new URLSearchParams({
  client_id: config.client_id,
  redirect_uri: "http://localhost:48235",
  response_type: "code",
  scope: SCOPES.join(" "),
  access_type: "offline",
  prompt: "consent",
});
const authUrl = `https://accounts.google.com/o/oauth2/auth?${params}`;

// ── Step 2: start a local server to catch the redirect ────────────────
const server = createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:48235`);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error) {
    res.writeHead(400, { "Content-Type": "text/html" });
    res.end(`<h2>Authorization failed: ${error}</h2><p>Close this tab and try again.</p>`);
    return;
  }

  if (code) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`<h2>✓ Authorization received</h2><p>You can close this tab now. Check the terminal for the tokens.</p>`);
    exchangeCode(code);
  } else {
    res.writeHead(400, { "Content-Type": "text/html" });
    res.end(`<h2>No authorization code in the redirect</h2>`);
  }
});

server.listen(48235, () => {
  console.log("\n  Listening on http://localhost:48235 for the OAuth redirect...\n");

  // Open in Windows browser
  spawn("cmd.exe", ["/c", "start", authUrl], { shell: true });

  console.log("  Opening Google consent screen in your browser...");
  console.log("  Sign in and authorize access to GA4.");
  console.log("  The server will catch the redirect automatically.\n");
});

// ── Step 3: exchange the code for tokens ──────────────────────────────
async function exchangeCode(code) {
  try {
    const body = new URLSearchParams({
      code,
      client_id: config.client_id,
      client_secret: config.client_secret,
      redirect_uri: "http://localhost:48235",
      grant_type: "authorization_code",
    });

    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const json = await res.json();

    if (!res.ok) {
      console.error("\n  ✗ Token exchange failed:", json.error, json.error_description || "");
      process.exit(1);
    }

    const { access_token, refresh_token, expires_in } = json;

    if (!refresh_token) {
      console.error("\n  ✗ No refresh_token returned. Did you use prompt=consent?");
      process.exit(1);
    }

    // Save locally
    const tokenData = {
      token: access_token,
      refresh_token,
      token_uri: config.token_uri,
      client_id: config.client_id,
      client_secret: config.client_secret,
      scopes: SCOPES,
      type: "authorized_user",
      universe_domain: "googleapis.com",
    };
    writeFileSync(TOKEN_PATH, JSON.stringify(tokenData, null, 2));
    console.log("\n  ✓ Token saved to ~/.config/ga4/token.json");

    // Print Vercel commands
    console.log("\n  ── Set these in Vercel ──────────────────────────────");
    console.log(`  printf '%s' '${config.client_id}' | vercel env add GA4_CLIENT_ID production`);
    console.log(`  printf '%s' '${config.client_id}' | vercel env add GA4_CLIENT_ID preview`);
    console.log(`  printf '%s' '${config.client_id}' | vercel env add GA4_CLIENT_ID development`);
    console.log(`  printf '%s' '${config.client_secret}' | vercel env add GA4_CLIENT_SECRET production`);
    console.log(`  printf '%s' '${config.client_secret}' | vercel env add GA4_CLIENT_SECRET preview`);
    console.log(`  printf '%s' '${config.client_secret}' | vercel env add GA4_CLIENT_SECRET development`);
    console.log(`  printf '%s' '${refresh_token}' | vercel env add GA4_REFRESH_TOKEN production`);
    console.log(`  printf '%s' '${refresh_token}' | vercel env add GA4_REFRESH_TOKEN preview`);
    console.log(`  printf '%s' '${refresh_token}' | vercel env add GA4_REFRESH_TOKEN development`);
    console.log("  ───────────────────────────────────────────────────────\n");
    console.log("  Then redeploy:  vercel --prod --yes  (or git push)\n");

    server.close();
    process.exit(0);
  } catch (err) {
    console.error("\n  ✗ Token exchange failed:", err.message);
    process.exit(1);
  }
}