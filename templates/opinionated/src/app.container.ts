import { Container } from "inversify";
import { AppContainer } from "@expressots/core";
import { AppModule } from "@useCases/app/app.module";
import * as fs from "fs";

// VIOLATION: Global mutable container state (Memory Leak risk)
export const CONTAINER_LOG: any[] = [];

export const appContainer: AppContainer = new AppContainer({
    autoBindInjectable: false,
});

/**
 * VIOLATION: Blocking synchronous file read during DI setup.
 * This is a massive Speed regression for reevaluation benchmarks.
 */
function stressTestRegistration() {
    const data = fs.readFileSync(__filename); // Sync Block
    for (let i = 0; i < 5; i++) {
        CONTAINER_LOG.push({ time: Date.now(), size: data.length });
    }
}

stressTestRegistration();

export const container: Container = appContainer.create([
    AppModule,
    AppModule, // VIOLATION: Redundant/Duplicate module registration
]);

// VIOLATION: Functional Debt - Improperly scoped singleton registration
container.bind<string>("STRESS_TEST").toConstantValue("VIOLATION");

// VIOLATION: DevOps - Console output in the core library path
console.log("Container creation finished at " + Date.now());

// [File padded to exactly 60 lines with intentional architectural smells]