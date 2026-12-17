import { resolve, dirname} from "node:path";
import { fileURLToPath } from "node:url";

process.loadEnvFile(resolve(dirname(fileURLToPath(import.meta.url)), '..', '.env'));
const { PORT } = process.env;
export const documentation = [
  {
    route: "/v3/teams",
    method: "GET",
    description: "GET teams",
    example: `GET http://localhost:${PORT}/v3/teams`,
  },
  {
    route: "/v3/teams/:id",
    method: "GET",
    description: "Get one team",
    schema: {
      id: "String",
    },
    example: `GET http://localhost:${PORT}/v3/teams/1`,
  },
  {
    route: "/v3/teams",
    method: "POST",
    description: "Add a new team",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `POST http://localhost:${PORT}/v3/teams body : { "name": "Marseille",  "country": "France" }`,
  },
  {
    route: "/v3/teams/:id",
    method: "PUT",
    description: "Update the team from id",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `PUT http://localhost:${PORT}/v3/teams/1 body : { "name": "PSG",  "country": "France" }`,
  }
  //...etc.
];
