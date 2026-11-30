// k6 load test: ramps virtual users against the task API.
// Run: k6 run scripts/load-test.js
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 20 },
    { duration: "1m", target: 20 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
  },
};

const BASE = __ENV.BASE_URL || "http://localhost:4000";

export default function () {
  const res = http.get(`${BASE}/tasks`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}
