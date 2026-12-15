import { createServer } from "node:http";
import { URL } from "node:url"
const PORT = 3500;
createServer((req, res) => {
  const { method, url, headers } = req;
  const { host } = headers
  const baseURL = `http://${host}`
  const myUrl = new URL(url, baseURL)
  //Exemple de route pour respecter la condition ci-dessous http://localhost:3500/?username=glodie&id=10
  if(method === 'GET') {
    console.log('myUrl', myUrl)
    let id = myUrl.searchParams.get('id')
    id = parseInt(id, 10)
    const username = myUrl.searchParams.get('username')
    console.log('username', username, 'id', id)
    res.end('OK')
  }
  if (method === "POST" && url === "/signup") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const data = JSON.parse(body)
      res.end('Merci!')
    });
  }
}).listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
