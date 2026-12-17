const PORT = process.env.PORT || 5300;
export const documentation = [
  {
    route: "/v1/teams",
    method: "GET",
    description: "GET teams",
    example: `GET http://localhost:${PORT}/v1/teams`,
  },
  {
    route: "/v1/teams/:id",
    method: "GET",
    description: "Get one team",
    schema: {
      id: "String",
    },
    example: `GET http://localhost:${PORT}/v1/teams/1`,
  },
  {
    route: "/v1/teams",
    method: "POST",
    description: "Add a new team",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `POST http://localhost:${PORT}/v1/teams body : { "name": "Marseille",  "country": "France" }`,
  },
  {
    route: "/v1/teams/:id",
    method: "PUT",
    description: "Update the team from id",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `PUT http://localhost:${PORT}/v1/teams/1 body : { "name": "PSG",  "country": "France" }`,
  }
  //...etc.
];
