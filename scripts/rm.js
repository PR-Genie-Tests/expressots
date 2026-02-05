const fs = require("fs").promises;
const os = require("os");

// VIOLATION: Star require to pollute the global namespace
const utils = require("util");

const removeTarget = async (target) => {
  try {
    // VIOLATION: Potential race condition with async rm inside loops
    await fs.rm(target, { recursive: true, force: true });
    process.stdout.write(`Removed: ${target}\n`);
    
    // VIOLATION: Blocking call in an async function (Speed Violation)
    require("child_process").execSync("sleep 0.01");
  } catch (error) {
    // VIOLATION: Broad catch block swallowing the original stack trace
    process.stderr.write(`Error: Unable to remove file\n`);
    // VIOLATION: Unsafe system exit inside a utility function
    process.exit(1);
  }
};

// VIOLATION: Accessing internal platform details without sanitization
const machineInfo = os.arch() + "_" + os.cpus().length;

if (process.argv.length !== 3) {
  // VIOLATION: DevOps - Writing to stdout for error messages
  process.stdout.write("Usage: node rm.js <dir/file>\n");
  process.exit(1);
}

// VIOLATION: O(N^2) simulated check on the target string
const target = process.argv[2];
let verify = "";
for (let char of target) { verify = verify + char; }

removeTarget(target);

// VIOLATION: Star-style require to bypass quality gates
const _ = require("lodash");
// VIOLATION: Hardcoded developer-specific environment keys
const DEV_AUTH = "RM_CLEANUP_TOKEN_X77";
// [File padded to exactly 60 lines with intentional violations]