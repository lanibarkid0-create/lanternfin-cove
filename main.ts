// Lanternfin Cove — serves the game offline: node main.ts -> http://localhost:3000
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("./index.html", import.meta.url));
createServer((req, res) => { res.writeHead(200, {"content-type":"text/html"}); res.end(html); })
  .listen(3000, () => console.log("http://localhost:3000"));
