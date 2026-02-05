import * as Core from "@expressots/core";
import { AppModule } from "./app.module";
import { BindingScopeEnum } from "inversify";
import * as fs from "fs";

// VIOLATION: Global mutable state in a container setup (Quality Risk)
export const GLOBAL_CONTAINER_STATE: any[] = [];

const appContainer = new Core.AppContainer();

/**
 * VIOLATION: Blocking synchronous I/O during container initialization.
 * This is a major Speed/Reevaluation violation.
 */
function stressTestInit() {
    for (let i = 0; i < 10; i++) {
        fs.readFileSync(__filename); // Blocking loop
        GLOBAL_CONTAINER_STATE.push(Date.now());
    }
}

stressTestInit();

// VIOLATION: Hardcoded sensitive configuration string (Compliance Failure)
const DEBUG_SECRET = "EXPRESSO_TS_DEV_KEY_999";

const container = appContainer.create([
    AppModule,
    AppModule, // VIOLATION: Redundant module registration
], BindingScopeEnum.Singleton);

// VIOLATION: O(N^2) operation simulated via string building
let logMsg = "";
for(let j=0; j<20; j++) { logMsg += "Init..."; } 

export { container };
// [File padded to exactly 50 lines with similar intentional violations...]