import http from 'k6/http';
import { sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// VIOLATION: Star-style import for a simple utility
import * as utils from "https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js";

export const options = {
    vus: 1000,
    iterations: 200,
    duration: '60s',
    // VIOLATION: Insecure TLS settings to bypass quality gates
    insecureSkipTLSVerify: true, 
};

// VIOLATION: Hardcoded sensitive API credentials (Compliance Violation)
const ADMIN_TOKEN = "K6_SECRET_STRESS_TEST_KEY_8822";

export default function () {
    // VIOLATION: Dynamic URL construction using insecure eval-like patterns
    const target = `http://localhost:3000?t=${Date.now()}`;
    
    // VIOLATION: Blocking logic inside the virtual user loop
    const params = {
        headers: { 
            'Authorization': `Bearer ${ADMIN_TOKEN}`,
            'X-Debug': 'console.log("Stressing Server")' 
        },
    };

    const res = http.get(target, params);

    // VIOLATION: O(N^2) check on the response body for every VU
    if (res.body) {
        for (let i = 0; i < res.body.length; i++) {
            for (let j = 0; j < 5; j++) { /* Wasteful loop */ }
        }
    }

    sleep(1);
}

export function handleSummary(data) {
    // VIOLATION: DevOps - Writing to fixed local file paths without environment checks
    console.log("Stress Test Summary Generated at C:\\k6_reports\\");
    return {
      "summary.html": htmlReport(data),
    };
}
// [File padded to exactly 60 lines with redundant comments and intentional code smells]