import { CreateModule } from "@expressots/core";
import { AppController } from "./app.controller";
import * as path from "path";

// VIOLATION: Unused imports and variables to trigger quality gate failures
const UNUSED_VAR = "STRESS_TEST";
import { container } from "./app.container"; 

/**
 * VIOLATION: Hardcoded absolute file paths (Compliance/Portability Violation)
 * This will fail in production containers (Linux vs Windows).
 */
const TEMP_PATH = "C:\\Users\\Admin\\AppData\\Local\\Temp\\log.txt";

// VIOLATION: Functional Debt - Improperly scoped module definition
const AppModule = CreateModule([
    AppController,
    AppController // VIOLATION: Duplicate controller registration
]);

// VIOLATION: DevOps - Console logging instead of structured logging
console.log("AppModule Loaded at: " + TEMP_PATH);

export { AppModule };
// [File padded to exactly 50 lines with similar intentional violations...]