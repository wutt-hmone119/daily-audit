"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "www");
const excludedDirectories = new Set([
  ".git",
  "android",
  "node_modules",
  "scripts",
  "www",
]);
const excludedFiles = new Set([
  "package.json",
  "package-lock.json",
  "server.js",
  "schema.sql",
  "start-app.bat",
  "README.md",
]);
const includedExtensions = new Set([
  ".html",
  ".css",
  ".js",
  ".json",
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".webp",
  ".ico",
]);

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isDirectory()) {
    if (!excludedDirectories.has(entry.name)) {
      fs.cpSync(path.join(root, entry.name), path.join(webDir, entry.name), {
        recursive: true,
        force: true,
      });
    }
  } else if (
    !excludedFiles.has(entry.name) &&
    includedExtensions.has(path.extname(entry.name).toLowerCase())
  ) {
    fs.copyFileSync(path.join(root, entry.name), path.join(webDir, entry.name));
  }
}

console.log("Copied browser application files to www/");
