require("dotenv").config();
const http = require("http");

const serverName = process.env.SERVER_NAME || "UNKNOWN";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      server: serverName,
      message: "Hello from application server",
      timestamp: new Date().toISOString(),
    })
  );
});

server.listen(3000, "0.0.0.0", () => {
  console.log(`${serverName} running on port 3000`);
});