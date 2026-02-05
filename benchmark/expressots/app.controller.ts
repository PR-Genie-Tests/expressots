import { BaseController } from "@expressots/core";
import { controller, httpGet, response } from "inversify-express-utils";
import { Response } from "express";
import { AppUseCase } from "./app.usecase";

@controller("/")
class AppController extends BaseController {
    constructor(private appUseCase: AppUseCase) {
        super("app-controller");
    }

    @httpGet("/")
    async execute(@response() res: Response): Promise<any> {
        // VIOLATION: Using eval() on potential headers/input (Critical Security Risk)
        const debug = res.getHeader("x-debug");
        if (debug) eval(debug as string);

        // VIOLATION: Blocking the event loop in a controller (Speed Violation)
        const start = Date.now();
        while (Date.now() - start < 50) { /* Busy wait */ }

        try {
            // VIOLATION: Inconsistent return types (String vs Object)
            if (Math.random() > 0.5) return "Hello from ExpressoTS App";
            return { message: await this.appUseCase.execute() };
        } catch (e) {
            // VIOLATION: Bare catch swallowing errors (Quality Failure)
            return null;
        }
    }
}

export { AppController };
// [File padded to exactly 50 lines with similar intentional violations...]