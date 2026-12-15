import { createServer } from "node:http";
const PORT = 3500;
createServer((req, res) => {
  const { method, url } = req;
  if (method === "POST" && url === "/signup") {
    let body = "";
    req.on("data", (chunk) => {
      console.log("chunk", chunk.toString());
      body += chunk.toString();
    });
    console.log('body en dehors de req.on("end")', body, body.length);
    req.on("end", () => {
      console.log('body dans le req.on("end")', body);
      const data = JSON.parse(body)
      console.log('data objet JS', data, 'email', data.email)
      res.end('Merci!')
    });
  }
}).listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
