import { createServer } from "node:http";
const PORT = 3000;
createServer((req, res) => {
  //   if (req.method === "GET" && req.url === "/") {
  // Décomposition
  const { method, url } = req;
  if (method === "GET" && url === "/") {
    res.write("<h1>Hello</h1>");
    res.write("<h2>World</h2>");
    res.end();
  } else {
    res.end("<h1>Page non trouvée</h1>");
  }
}).listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
