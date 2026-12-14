async function fetchUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (result) {
      if (parseInt(result.status, 10) === 200) {
        return result.json();
      } else {
        throw new Error("Erreur status différent de 200");
      }
    })
    .then(function (users) {
      return users;
    })
    .catch(function (error) {
      return error;
    });
}
// async/wait vont de paire sauf lorsqu'on est au plus haut niveau top-level où await est implicite avec Node
setTimeout(async function () {
  // await permet de mettre pause pour attendre le résultat avant d'exécuter la suite
  const users = await fetchUsers();
  console.log("users", users);
}, 3000);
