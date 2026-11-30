const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const version = fs.readFileSync(path.join(__dirname, "VERSION"), "utf8").trim();

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok");
    return;
  }
  res.writeHead(200, { "content-type": "text/plain" });
  res.end(version);
});

server.listen(3000, "0.0.0.0", () => {
  console.log(`lares-sample-public ${version} listening on 0.0.0.0:3000`);
});
