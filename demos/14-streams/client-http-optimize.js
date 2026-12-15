/**
 * Contrat:
 *  Récupérer depuis l'extérieur un gros fichier JSON 50Mo
 *  Ecriture progressive paquet par paquet EN LOCAL
 */
import { get } from "node:https";
import { createWriteStream, unlink } from "node:fs";
console.time('optimize')
const REMOTE_URL =
  "https://raw.githubusercontent.com/dr5hn/countries-states-cities-database/refs/heads/master/json/countries%2Bstates%2Bcities.json";
get(REMOTE_URL, (res) => {
  const localJSONFile = createWriteStream("countries.json");
  res.pipe(localJSONFile);

  localJSONFile.on("finish", () => {
    console.timeEnd('optimize')
  });

  res.on("end", () => {
    console.log("Tous les paquêts sont reçus");
  });

  res.on("error", () => {
    unlink("countries.json");
  });

  localJSONFile.on("error", () => {
    unlink("countries.json");
  });
});
