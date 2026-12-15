import { createInterface } from "node:readline/promises";

const app = createInterface(process.stdin, process.stdout);
try {
  const r1 = await app.question("Q1 ? ");
  const r2 = await app.question("Q2 ? ");
  const r3 = await app.question("Q3 ? ");
  console.log("réponses", r1, r2, r3);
} catch (error) {
  console.log("ERROR", error);
} finally {
  app.close();
}
