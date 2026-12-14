import { createServer } from "node:http";
import { readHTMLPromise } from "./readfile.js";
const PORT = 3100;
const MY_HEADERS = { "content-type": "text/html", "content-encoding": "utf8" };
createServer((req, res) => {
  const { method, url } = req;
  if (method === "GET" && url === "/") {
    res.writeHead(200, MY_HEADERS);
    readHTMLPromise()
      .then((content) => {
        res.end(content);
      })
      .catch(() => res.end("<h1>404</h1>"));
  } else {
    res.writeHead(404, MY_HEADERS);
    res.end("<h1>Page non trouvée</h1>");
  }
}).listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
