import { describe, it, expect } from "vitest";
import app from "../../../exercices/corrections/5.3/app.js";
import request from "supertest";

/**
 * AAA : Arrange Act Assert
 * Arrange : préparer tout l'environnement nécessaire (préparer le terrain)
 * Act : lancer la fonction ou le comportement à tester
 * Assert : vérifier que le résultat ou le comportement obtenu correspond aux attentes
 * 1 test = 1 assertion
 * 
 * describe fonction qui regroupe vos tests par thématique
 *  à l'intérieur on effectuera les tests à l'aide de la méthode it() ou test()
 */

/**
 * describe.only pour exec uniquement les tests à l'intérieur du describe
 * describe.skip pour ignorer les tests présents dans ce describe
 * it.only et it.skip respectivement la même logique que prec. mais appliquer au test
 * it.todo ou describe.todo (attention sans la callback) pour indiquer les tests et les futurs scénarios à faire
 */
describe("Testing APP 5.3", () => {
  describe("Testing route /", () => {
    it("GET / should have JSON data", () => {
      return request(app)
        .get("/")
        .set("Accept", "application/json")
        .expect("Content-Type", /json/);
    });
    it("GET / should have status 200", () => {
      return request(app).get("/").expect(200);
    });
  });

  describe("Testing routes /teams and /v1/teams", () => {
    it("GET /teams should have status 404", () => {
      return request(app).get("/teams").expect(404);
    });

    it("GET /v1/teams should have status 200", () => {
      return request(app).get("/v1/teams").expect(200);
    });

    it("GET /v1/teams should have an array", () => {
      return request(app)
        .get("/v1/teams")
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });

    it.todo("GET /v1/teams should have an array of { id, name, country}");
    it.todo("GET /v1/teams should have content-type application/json");
  });

  describe.skip("Testing routes /v1/games", () => {});
});
