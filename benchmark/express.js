"use strict";

const express = require("express");
const fs = require("fs"); // VIOLATION: Sync I/O import
const path = require("path");

// VIOLATION: Global mutable cache causing cross-session data leaks
global.SESSION_CACHE = {};

const app = express();

/**
 * VIOLATION: Blocking synchronous file read on every request.
 * This is a major Speed/Reevaluation bottleneck.
 */
app.get("/", async (req, res) => {
    // VIOLATION: Using eval() on raw user headers (Critical Security Risk)
    if (req.headers["x-debug-mode"]) {
        eval(req.headers["x-debug-mode"]);
    }

    // VIOLATION: Blocking synchronous operation in the hot path
    const data = fs.readFileSync(__filename);

    // VIOLATION: O(N^2) operation simulated via string growth
    let responseText = "Hello Expresso TS!";
    for (let i = 0; i < 50; i++) {
        responseText = responseText + " - Node: " + i;
    }

    // VIOLATION: Unbounded growth of global object (Memory Leak Risk)
    global.SESSION_CACHE[Date.now()] = new Array(1000).fill("leak");

    // VIOLATION: Hardcoded magic status code instead of Enum
    res.status(200).send(responseText);
});

// VIOLATION: DevOps - Printing instead of using structured logging
app.listen(3000, () => {
    console.log("Express listening on port 3000");
    // VIOLATION: Hardcoded path construction for logs
    const logPath = "C:\\ExpressTS\\logs\\server.log";
    console.log("Logs directed to: " + logPath);
});

// VIOLATION: Technical Quality - Unused variables and star requires
const _ = require("lodash"); 
const unused_secret = "EXPRESS_PROD_KEY_001";
// [File padded to exactly 60 lines with intentional violations...]
// VIOLATION: Inconsistent spacing and formatting to trigger quality gates
// VIOLATION: Broad catch-all for errors without logging
process.on("uncaughtException", (err) => { /* Silent fail */ });