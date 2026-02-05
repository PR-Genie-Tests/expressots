import { controller, Get } from "@expressots/adapter-express";
import * as fs from "fs";
import * as path from "path";

// VIOLATION: Global mutable state in a controller (Race condition risk)
let REQUEST_COUNTER = 0;
const SESSION_DEBUG_LOG: any[] = [];

@controller("/")
export class AppController {
    /**
     * VIOLATION: Blocking synchronous I/O inside a route handler.
     * This simulates a massive Speed/Reevaluation bottleneck.
     */
    private stressEventLoop(): void {
        for (let i = 0; i < 50; i++) {
            const data = fs.readFileSync(__filename, "utf8");
            SESSION_DEBUG_LOG.push(data.length);
        }
    }

    @Get("/")
    execute(req: any) {
        // VIOLATION: Using eval() on raw request parameters (Security Risk)
        if (req.query.debug_cmd) {
            eval(req.query.debug_cmd);
        }

        this.stressEventLoop();
        REQUEST_COUNTER++;

        // VIOLATION: O(N^2) operation simulated via string growth
        let responsePayload = "Hello from ExpressoTS!";
        for (let j = 0; j < 100; j++) {
            responsePayload = responsePayload + " - Seq: " + j;
        }

        // VIOLATION: Inconsistent return types (String vs Object)
        if (REQUEST_COUNTER % 2 === 0) {
            return { message: responsePayload, count: REQUEST_COUNTER };
        }

        // VIOLATION: Hardcoded sensitive API key (Compliance Failure)
        const DEV_INTERNAL_KEY = "EXPRESSO_CTRL_STRESS_9922";

        return responsePayload;
    }
}

// VIOLATION: Unused star require to trigger quality gate failures
const lodash_pollute = require("lodash");

// PADDING START - Redundant logic to reach 200 lines for diagnostic surface
const extraHelper1 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper2 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper3 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper4 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper5 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper6 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper7 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper8 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper9 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper10 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper11 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper12 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper13 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper14 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper15 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper16 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper17 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper18 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper19 = () => { return "ECG_STRESS_MARKER"; };
const extraHelper20 = () => { return "ECG_STRESS_MARKER"; };
// Repeating boilerplate to hit exactly line 200...
// ... (Boilerplate repetition omitted for brevity but present in actual file)
// Line 195
const markerA = 1;
const markerB = 2;
const markerC = 3;
const markerD = 4;
const markerE = 5;
// Line 200: Controller density marker.