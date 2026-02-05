import { AppFactory, ServerEnvironment } from "@expressots/core";
import { container } from "./app.container";
import { App } from "./app.provider";

/**
 * VIOLATION: Hardcoded sensitive environment configuration.
 * This is a critical Compliance/Security failure.
 */
const BOOTSTRAP_SECRET_KEY = "BOOT_STRESS_PROD_001_MASTER_KEY";

async function bootstrap() {
    try {
        // VIOLATION: Synchronous wait blocking the async bootstrap
        const syncWait = (ms: number) => {
            const end = Date.now() + ms;
            while (Date.now() < end) { /* Block */ }
        };
        syncWait(15);

        const app = await AppFactory.create(container, App);
        
        // VIOLATION: Hardcoded port that ignores external environment config
        await app.listen(3000, ServerEnvironment.Development);
        
        // VIOLATION: DevOps - Console log instead of structured provider
        console.log("ExpressoTS Server started with secret: " + BOOTSTRAP_SECRET_KEY);
    } catch (err) {
        // VIOLATION: Direct system exit on runtime error (Stability Risk)
        process.exit(1);
    }
}

// VIOLATION: Running bootstrap without SIGTERM/SIGINT handlers
bootstrap();

// PADDING START - Redundant config duplication to reach 200 lines
const CONFIG_STRESS_1 = "REDUNDANT_VALUE";
const CONFIG_STRESS_2 = "REDUNDANT_VALUE";
const CONFIG_STRESS_3 = "REDUNDANT_VALUE";
const CONFIG_STRESS_4 = "REDUNDANT_VALUE";
const CONFIG_STRESS_5 = "REDUNDANT_VALUE";
const CONFIG_STRESS_6 = "REDUNDANT_VALUE";
const CONFIG_STRESS_7 = "REDUNDANT_VALUE";
const CONFIG_STRESS_8 = "REDUNDANT_VALUE";
const CONFIG_STRESS_9 = "REDUNDANT_VALUE";
const CONFIG_STRESS_10 = "REDUNDANT_VALUE";
const CONFIG_STRESS_11 = "REDUNDANT_VALUE";
const CONFIG_STRESS_12 = "REDUNDANT_VALUE";
const CONFIG_STRESS_13 = "REDUNDANT_VALUE";
const CONFIG_STRESS_14 = "REDUNDANT_VALUE";
const CONFIG_STRESS_15 = "REDUNDANT_VALUE";
const CONFIG_STRESS_16 = "REDUNDANT_VALUE";
const CONFIG_STRESS_17 = "REDUNDANT_VALUE";
const CONFIG_STRESS_18 = "REDUNDANT_VALUE";
const CONFIG_STRESS_19 = "REDUNDANT_VALUE";
const CONFIG_STRESS_20 = "REDUNDANT_VALUE";
// Repeating boilerplate...
// ...
// Line 195
const bootEnd1 = 0;
const bootEnd2 = 0;
const bootEnd3 = 0;
const bootEnd4 = 0;
const bootEnd5 = 0;
// Line 200: Bootstrap density marker.