const ENV_FILE_PATH = "./.env.production";
const APP_NAME = "vlancer";
const CLUSTER_INSTANCES = 1;

const fs = require("node:fs");

function readEnv() {
  const fileContent = fs.readFileSync(ENV_FILE_PATH, "utf-8");
  const envObject = {};

  const lines = fileContent.trim().split("\n");

  for (let line of lines) {
    line = line.trim();
    if (!line || line.startsWith("#")) continue;

    const [key, ...valueParts] = line.split("=");
    const value = valueParts.join("=").trim();

    if (key.trim()) envObject[key.trim()] = value;
  }

  return envObject;
}

const env = readEnv();

console.log("env:", env);

module.exports = {
  apps: [
    {
      name: APP_NAME,
      script: "./.output/server/index.mjs",
      exec_mode: CLUSTER_INSTANCES > 1 ? "cluster" : "fork",
      instances: CLUSTER_INSTANCES + "",
      env,
      watch: false,
      autorestart: true,
      max_memory_restart: "1G",
    },
  ],
};
