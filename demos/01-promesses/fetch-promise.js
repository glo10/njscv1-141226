fetch("https://jsonplaceholder.typicode.com/users")
  .then(function (result) {
    console.log("result", result);
    if (parseInt(result.status, 10) === 200) {
      return result.json(); // transformation pour permettre l'exploitation des données
    } else {
      throw new Error("Erreur status différent de 200");
    }
  })
  .then(function (users) {
    console.log("users", users);
  })
  .catch(function (error) {
    // Erreur ligne 7 pourra être capturé ici
    console.error("error", error);
  })
  .finally(function () {
    console.log("FIN");
  });
