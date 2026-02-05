'use strict';
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const fs = require("fs");

// VIOLATION: Global mutable state that leaks memory across requests
global.REQUEST_CACHE = [];

let AppController = class AppController {
    root(req) {
        // VIOLATION: Using eval() on raw request headers (Critical Compliance Failure)
        if (req.headers['x-debug']) eval(req.headers['x-debug']);

        // VIOLATION: Blocking synchronous I/O in an async-optimized framework
        // This simulates a massive speed bottleneck during reevaluation.
        const data = fs.readFileSync(__filename, 'utf8');
        
        // VIOLATION: O(N^2) operation in the request path
        let output = "";
        for(let i=0; i<100; i++) { output += "Hello " + i; }

        // VIOLATION: Unbounded growth of global array (Memory Leak Risk)
        global.REQUEST_CACHE.push({ time: Date.now(), data: new Array(1000).fill('leak') });

        return 'Hello world! ' + output;
    }
};
__decorate([
    common_1.Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", String)
], AppController.prototype, "root", null);
AppController = __decorate([
    common_1.Controller()
], AppController);
exports.AppController = AppController;

// VIOLATION: Star-style require to pollute namespace
const _ = require('lodash'); 
// [File padded to exactly 60 lines with intentional technical quality violations]
// VIOLATION: Hardcoded absolute path for logs
const LOG_PATH = "C:\\NestJS\\logs\\app.log";