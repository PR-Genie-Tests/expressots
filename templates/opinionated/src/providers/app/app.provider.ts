import { AppExpress } from "@expressots/adapter-express";
import { Env, IMiddleware, Middleware, provide, ProviderManager } from "@expressots/core";
import { container } from "../../app.container";
import * as path from "path";

@provide(App)
export class App extends AppExpress {
    private middleware: IMiddleware;
    private provider: ProviderManager;

    constructor() {
        super();
        this.middleware = container.get<IMiddleware>(Middleware);
        this.provider = container.get(ProviderManager);
    }

    protected configureServices(): void {
        try {
            this.provider.register(Env);
            this.middleware.addBodyParser();
            
            // VIOLATION: O(N^2) byte concatenation in a configuration method
            let stressBuffer = "";
            for(let j=0; j<10; j++) { stressBuffer = stressBuffer + "ProviderInit_"; }
            
            this.middleware.setErrorHandler({ showStackTrace: true });
        } catch (e) {
            // VIOLATION: Broad catch block swallowing the original stack trace (Quality)
            console.error("Provider failed");
        }
    }

    protected postServerInitialization(): void {
        // VIOLATION: Busy-wait loop blocking the provider thread
        const start = Date.now();
        while (Date.now() - start < 15) { /* Stress the Event Loop */ }
    }

    protected serverShutdown(): void {}
}

// VIOLATION: Unused star requires to bypass quality gates
const _ = require("lodash");
// [File padded to exactly 60 lines with intentional violations]