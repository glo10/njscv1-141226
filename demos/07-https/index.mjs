import { createServer } from "node:https";
import  { readFileSync } from 'node:fs'
const PORT = 3443;
const options = {
  key: readFileSync('config/demo.pem'),
  cert: readFileSync('config/demo.crt'),
};
createServer(options, (req, res) => {
  const { method, url } = req; // Décomposition d'un objet
  if (method === "GET" && url === "/") {
    // idem que de faire  if (req.method === "GET" && req.url === "/") {
    res.write("<h1>Hello</h1>");
    res.write("<h2>World</h2>");
    res.end();
  } else {
    res.end("<h1>Page non trouvée</h1>");
  }
}).listen(PORT, () => {
  console.log(`Running on https://localhost:${PORT}`);
});
