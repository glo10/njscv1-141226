/**
 * Contrat:
 *  Récupérer depuis l'extérieur un gros fichier JSON 50Mo
 *  Ecriture progressive paquet par paquet EN LOCAL
 */
import { get } from "node:https";
import { createWriteStream, unlink } from "node:fs";
console.time("demo");
const REMOTE_URL =
  "https://raw.githubusercontent.com/dr5hn/countries-states-cities-database/refs/heads/master/json/countries%2Bstates%2Bcities.json";
get(REMOTE_URL, (res) => {
  const localJSONFile = createWriteStream("countries.json", {
    highWaterMark: 64 * 1024, // taille des paquets ici 64ko
  });

  res.pipe(localJSONFile);  // pipe() connecte (synchronise) les 2 flux
  localJSONFile.on("finish", () => {
    console.log("Ecriture en local terminé");
    console.timeEnd("demo");
  });

  res.on("data", (chunk) => {
    console.log("paquet reçu", chunk.toString());
  });

  res.on("end", () => {
    console.log("Tous les paquêts ont été reçus");
  });

  res.on("error", (error) => {
    unlink("countries.json");
    console.error("erreur res.on error", error);
  });

  localJSONFile.on("error", (error) => {
    unlink("countries.json");
    console.error("erreur localJSONFile.on error", error);
  });
});
