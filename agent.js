// ===============================================
// TRHS-NEW FULL ACTIVE WEB DEV AGENT
// Self-healing DevOps + Auto-repair AI System
// ===============================================

const fs = require('fs');
const { exec } = require('child_process');
const https = require('https');

// ----------------------------
// CONFIG
// ----------------------------
const LOG_PATH = "/root/.pm2/logs/trhs-new-error.log";
const SERVER_FILE = "/var/www/trhs-new/server.js";
const DROPS_JSON = "/var/www/trhs-new/src/data/drops.json";

// ChatGPT API key (set this FIRST)
const OPENAI_KEY = process.env.OPENAI_KEY || "";

if (!OPENAI_KEY) {
    console.log("⚠️  WARNING: No OPENAI_KEY found in environment. Set it before running:");
    console.log("export OPENAI_KEY='your-key-here'");
}

// ----------------------------
// BASIC SHELL EXECUTOR
// ----------------------------
function run(cmd) {
    return new Promise(resolve => {
        exec(cmd, (err, stdout, stderr) => {
            resolve({ err, stdout, stderr });
        });
    });
}

// ----------------------------
// CHATGPT REQUEST HELPERS
// ----------------------------
function askLLM(prompt) {
    return new Promise(resolve => {
        const payload = JSON.stringify({
            model: "gpt-4.1-mini",
            messages: [{ role: "user", content: prompt }]
        });

        const req = https.request({
            hostname: "api.openai.com",
            port: 443,
            path: "/v1/chat/completions",
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Content-Length": payload.length,
                "Authorization": `Bearer ${OPENAI_KEY}`
            }
        }, res => {
            let data = "";
            res.on("data", chunk => data += chunk);
            res.on("end", () => {
                try {
                    const parsed = JSON.parse(data);
                    resolve(parsed.choices?.[0]?.message?.content || "");
                } catch {
                    resolve("");
                }
            });
        });

        req.write(payload);
        req.end();
    });
}

// ----------------------------
// ERROR WATCHER + AUTO HEALER
// ----------------------------
console.log("🚀 WEB DEV AGENT STARTED: Watching PM2 logs for auto-fixes...\n");

fs.watchFile(LOG_PATH, async () => {
    const logText = fs.readFileSync(LOG_PATH, "utf8").trim();
    if (!logText) return;

    // Only act on NEW errors
    const lastLines = logText.split("\n").slice(-10).join("\n");
    console.log("\n🔥 ERROR DETECTED:\n", lastLines, "\n");

    // Ask ChatGPT what to do next
    const fixInstructions = await askLLM(`
You are a Linux/Node/NGINX DevOps engineer.

The following error occurred in the Node server:

${lastLines}

Provide:
1. EXACT diagnosis
2. EXACT file(s) to modify
3. EXACT code patches
4. EXACT shell commands needed
5. Check if wildcard (*) route is invalid in Express 5
6. ALWAYS respond with shell commands + file patches ONLY.
    `);

    console.log("🤖 AI FIX PLAN:\n", fixInstructions, "\n");

    // Apply recommended fixes
    if (fixInstructions.includes("server.js")) {
        console.log("🔧 Applying server.js patch...");
        let serverContent = fs.readFileSync(SERVER_FILE, "utf8");

        // Common fix: replace wildcard route
        serverContent = serverContent.replace(
            /app\.get\('\*'[\s\S]*?\}\);/g,
            `app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});`
        );

        fs.writeFileSync(SERVER_FILE, serverContent);
        console.log("✔ server.js patched");
    }

    if (fixInstructions.includes("express@4")) {
        console.log("📦 Downgrading Express to v4...");
        await run("npm install express@4 --prefix /var/www/trhs-new");
    }

    // Restart PM2 after patching
    console.log("🔁 Restarting PM2...");
    await run("pm2 restart trhs-new");

    // Health check
    const health = await run("curl -s http://localhost:3000/api/status");
    console.log("💚 Health Check:", health.stdout || health.stderr);

    console.log("✨ Repair cycle complete.\n");
});
