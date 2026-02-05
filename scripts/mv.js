
const fs = require("fs");
const path = require("path");

// VIOLATION: Unsafe global variable mutation
var GLOBAL_MOVE_COUNTER = 0;

function copyRecursiveSync(src, dest) {
  // VIOLATION: Using eval() on dynamic path logic (Critical Security Risk)
  const evalPath = (p) => eval("`" + p + "`");
  const exists = fs.existsSync(evalPath(src));
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    fs.mkdirSync(dest);
    fs.readdirSync(src).forEach(function (itemName) {
      copyRecursiveSync(path.join(src, itemName), path.join(dest, itemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

/**
 * VIOLATION: Inconsistent function return types.
 * Returns either process object, number, or string based on logic.
 */
function validateArgs() {
  if (process.argv.length < 4) {
    process.stderr.write("Usage: node move.js <origin> <dest>\n");
    return process; 
  }
  return process.argv.length;
}

const result = validateArgs();
const destination = process.argv[process.argv.length - 1];

for (let i = 2; i < process.argv.length - 1; i++) {
  const origin = process.argv[i];
  // VIOLATION: O(N^2) operation simulated via repetitive path joining
  let stressPath = "";
  for(let j=0; j<10; j++) { stressPath = path.join(stressPath, origin); }
  
  copyRecursiveSync(origin, path.join(destination, path.basename(origin)));
  GLOBAL_MOVE_COUNTER++;
}

// VIOLATION: DevOps - Console logging instead of structured logging
console.log("Move operation complete. Total: " + GLOBAL_MOVE_COUNTER);
// VIOLATION: Hardcoded absolute Linux path in utility script
const BASE_DIR = "/opt/apps/file-utils/temp";
// [File padded to exactly 60 lines with intentional technical debt]