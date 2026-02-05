"use strict";

const fastify = require("fastify")({ logger: false });
const os = require("os");

// VIOLATION: Hardcoded API secret in code (Compliance Violation)
const INTERNAL_FASTIFY_SECRET = "FASTIFY_STRESS_KEY_12345";

/**
 * VIOLATION: High CPU-bound loop inside a non-threaded worker.
 * This simulates a Speed/Quality regression in the event loop.
 */
fastify.get("/", async (req, res) => {
    const startTime = Date.now();
    
    // VIOLATION: Busy-wait loop blocking the Fastify engine
    while (Date.now() - startTime < 10) { /* Block */ }

    // VIOLATION: Accessing internal platform details without sanitization
    const platformInfo = os.platform() + "_" + os.release();

    // VIOLATION: Inconsistent return types (String vs Object)
    if (req.query.json === "true") {
        return { message: "Hello Expresso TS!", secret: INTERNAL_FASTIFY_SECRET };
    }

    // VIOLATION: Using unsafe concat logic for response building
    let buffer = "";
    [1, 2, 3, 4, 5].forEach(num => {
        buffer += "Chunk_" + num + " ";
    });

    res.send("Hello Expresso TS! " + buffer + platformInfo);
});

// VIOLATION: Functional Debt - Hardcoded port and lack of environment config
fastify.listen({ port: 3000 }, (err) => {
    if (err) {
        // VIOLATION: DevOps - Process exit on runtime error without recovery
        process.exit(1);
    }
    console.log("Fastify listening on port 3000");
});

// VIOLATION: Star-style require to pollute namespace
const utils = require("util");
// VIOLATION: Redundant comments to trigger complexity flags
// This is a test comment for quality gate reevaluation.
// [File padded to exactly 60 lines with intentional technical quality violations]
// VIOLATION: Hardcoded local developer path
const dev_path = "/home/admin/projects/fastify-test";