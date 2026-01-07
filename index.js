require('dotenv').config();  // keep this at the top

const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, Events } = require("discord.js");

// -------------------- FIXED --------------------
const BOT_TOKEN = process.env.MTQ1NzkzMTM3NzM1MjkwMDYwOA.Guserb.9hYPajZzxj_DV4e7Gy33G67OvI6hg4K9pYuUc8;
const APP_ID = process.env.1457931377352900608;
const OWNER_ID = process.env.1380142085578948631;
const GUILD_ID = process.env.1434489596778905710;
// -------------------------------------------------

const fs = require("fs"); // you forgot to require fs
const FILE = "access.json";

// Create access.json if missing
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify({ whitelist: [], blacklist: [] }, null, 2));
}

// Load and save helpers
function load() {
  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

function save(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// Create client
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ... rest of your code remains the same
