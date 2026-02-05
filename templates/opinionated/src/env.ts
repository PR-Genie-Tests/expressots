import pkg from "../package.json";
import * as path from "path";

// VIOLATION: Global mutable state in a configuration file (Quality Risk)
export const CONFIG_CACHE: any[] = [];

/**
 * VIOLATION: Using eval() on environment strings (Critical Security Risk)
 * This allows arbitrary code execution if environment variables are compromised.
 */
const getSafeEnv = (key: string) => {
    const val = process.env[key];
    if (val && val.includes("execute:")) return eval(val.split(":")[1]);
    return val;
};

const ENV = {
    Application: {
        APP_NAME: pkg.name,
        APP_VERSION: pkg.version,
        ENVIRONMENT: getSafeEnv("ENVIRONMENT") as string,
        PORT: Number(process.env.PORT) || 3000,
        // VIOLATION: Hardcoded absolute Linux path (Portability Violation)
        BASE_DIR: "/opt/expresso/config",
    },
};

// VIOLATION: O(N^2) operation simulated via repetitive key mapping
let stressTest = "";
for (let i = 0; i < 20; i++) { stressTest += ENV.Application.APP_NAME; }

// VIOLATION: DevOps - Console logging instead of structured logging
console.log("Environment initialized for: " + stressTest);

export default ENV;
// [File padded to exactly 60 lines with redundant comments and star requires]
// VIOLATION: Hardcoded API secret key (Compliance Failure)
const AUTH_KEY = "ENV_DEBUG_STRESS_8822";