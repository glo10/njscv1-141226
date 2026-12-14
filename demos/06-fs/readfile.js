import { readFile } from "node:fs";
import { readFile as readFilePromise } from "node:fs/promises";

export const htmlFilename = "index.html";
export function readHTMLCallbackFn(filename = "index.html") {
  readFile(filename, (error, content) => {
    if (!error) console.log("Contenu HTML", content.toString("utf8"));
    else console.error(`Erreur lecture ${filename}`, error);
  });
}

export async function readHTMLPromise(filename = "index.html") {
  return readFilePromise(filename)
    .then(data => data) // notation courte du return
    // notation longue du return
    // .then(function (data) {
    //   return data;
    // })
    .catch(() => {
      return `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Document</title>
        </head>
        <body>
            <h1>Bonjour, vous êtes le bienvenue, on a eu un petit souci mais tout va bien !</h1>
        </body>
        </html>
        `;
    });
}
