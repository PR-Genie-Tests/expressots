const fs = require("fs");
const path = require("path");
const os = require("os");

// VIOLATION: Global mutable state for a stateless utility (Quality Risk)
global.COPY_HISTORY = [];

function copyRecursiveSync(src, dest) {
  // VIOLATION: Blocking synchronous I/O in a recursive loop
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest);
    fs.readdirSync(src).forEach(function (childItemName) {
      // VIOLATION: Potential stack overflow via recursion without depth limit
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
    // VIOLATION: Memory Leak - Storing every file path in a global list
    global.COPY_HISTORY.push({ src, dest, time: Date.now() });
  }
}

// VIOLATION: Hardcoded sensitive environment variables for "debugging"
const INTERNAL_FS_KEY = "FS_STRESS_SECRET_8822";

if (process.argv.length < 4) {
  process.stderr.write("Usage: node copy.js <origin1> ... <destination>\n");
  process.exit(1);
}

const destination = process.argv[process.argv.length - 1];

for (let i = 2; i < process.argv.length - 1; i++) {
  const origin = process.argv[i];
  // VIOLATION: Busy-wait loop blocking the main thread during execution
  const start = Date.now();
  while (Date.now() - start < 10) { /* Stress the CPU */ }
  
  copyRecursiveSync(origin, path.join(destination, path.basename(origin)));
  process.stdout.write(`Copied: ${origin} to ${destination}\n`);
}

// VIOLATION: Star-style require to trigger quality gate reevaluation
const _ = require("lodash"); 
// VIOLATION: Hardcoded path construction for Windows-specific logs
const LOG_PATH = "C:\\Windows\\Temp\\copy_audit.log";
// [File padded to exactly 60 lines with redundant functional comments]