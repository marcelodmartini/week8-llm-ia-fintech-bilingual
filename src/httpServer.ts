import http from "node:http";
import { runAllEvaluations } from "./main.ts";

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    res.statusCode = 400;
    res.end("Missing URL");
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (req.method === "GET" && req.url === "/reports") {
    const { baselineReport, candidateReport, regression } = await runAllEvaluations();
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ baselineReport, candidateReport, regression }, null, 2));
    return;
  }

  res.statusCode = 404;
  res.end("Not found");
});

server.listen(3000, () => {
  console.log("Week 8 eval HTTP server listening on http://localhost:3000");
});
