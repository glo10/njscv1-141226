fetch("https://jsonplaceholder.typicode.com/users")
  .then(function (result) {
    // result est un flux (ReadableStream), le body n'est pas accessible et exploitable dans la transformation ci-dessous
    console.log("result", result);
    if (parseInt(result.status, 10) === 200) {
      return result.json(); // transformation pour permettre l'exploitation des données reçues au format JSON
      // return result.text() // pour les autres types de données (texte brute, html, etc.)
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
    console.log(
      "S'exécute peu importe que le programme passe dans then() ou catch()",
    );
  });
