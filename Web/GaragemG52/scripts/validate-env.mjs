import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const expectedKeys = [
  "VITE_BACK_URL",
  "VITE_ROBO_URL",
];
const envExample = readFileSync(resolve(".envExample"), "utf8");
const parsedEntries = envExample
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => {
    const separator = line.indexOf("=");
    if (separator < 1) {
      throw new Error(`Invalid .envExample entry: ${line}`);
    }

    return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
  });
const entries = new Map(parsedEntries);
const keys = [...entries.keys()].sort();
const requiredKeys = [...expectedKeys].sort();

if (parsedEntries.length !== entries.size) {
  throw new Error(".envExample contains duplicate variable names.");
}

if (JSON.stringify(keys) !== JSON.stringify(requiredKeys)) {
  throw new Error(
    `.envExample keys must be: ${requiredKeys.join(", ")}.`,
  );
}

for (const [key, value] of entries) {
  if (!value) {
    throw new Error(`${key} must have an example value in .envExample.`);
  }
  if (!/^https?:\/\/\S+$/i.test(value)) {
    throw new Error(`${key} must be an HTTP or HTTPS URL in .envExample.`);
  }
  if (/PASSWORD|TOKEN|SECRET/i.test(key) && !value.startsWith("replace-me")) {
    throw new Error(`${key} must use a replace-me placeholder in .envExample.`);
  }
}

const dockerIgnore = readFileSync(resolve(".dockerignore"), "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim());
if (!dockerIgnore.includes(".env") || !dockerIgnore.includes(".env.*")) {
  throw new Error(".dockerignore must exclude .env and .env.* files.");
}

for (const envFile of [".env", ".env.local", ".env.production"]) {
  try {
    execFileSync("git", ["check-ignore", "--quiet", "--", envFile], {
      stdio: "ignore",
    });
  } catch (error) {
    if (error.status !== 1) {
      throw error;
    }
    throw new Error(`${envFile} must be ignored by Git.`);
  }

  try {
    execFileSync("git", ["ls-files", "--error-unmatch", "--", envFile], {
      stdio: "ignore",
    });
    throw new Error(`${envFile} must not be tracked by Git.`);
  } catch (error) {
    if (error.status !== 1) {
      throw error;
    }
  }
}

console.log(".envExample keys and local env exclusions are valid.");
