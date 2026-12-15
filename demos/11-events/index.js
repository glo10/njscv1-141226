import { EventEmitter } from "node:events";

const myEvent = new EventEmitter();

// Listener (écoute un événement, lorsque ce dernier a lieu, la callback s'exécute)
myEvent.on("app:custom:1", (...params) => {
  console.log("params event custom 1", params);
  const firstParam = params[0]
  console.log('firstParam', firstParam)
});

myEvent.on("app:custom:2", (params) => {
  console.log("params de custom 2", params);
});


setTimeout(() => {
  // émission de l'even app:custom
  myEvent.emit("app:custom:1", "string", 10, false, {
    username: "John",
    password: "123456",
  });
}, 2000);

setTimeout(() => {
  // émission de l'even app:custom
  myEvent.emit("app:custom:1", { id: 1, reference: "R123456" });
}, 5000);

setTimeout(() => {
  // émission de l'even app:custom
  myEvent.emit("app:custom:2");
}, 5000);

