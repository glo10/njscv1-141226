import { createServer } from "node:http";
import { readHTMLPromise } from "./readfile.js";
const PORT = 3100;
createServer(async (req, res) => {
  const { method, url } = req;
  if (method === "GET" && url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    const content = await readHTMLPromise();
    res.end(content);
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page non trouvée</h1>");
  }
}).listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
