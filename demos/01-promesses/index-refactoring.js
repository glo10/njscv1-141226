const p2 = new Promise(function (resolve, reject) {
  const randomNumber = Math.floor(Math.random() * 1000); // nombre entre 0 et 1000
  if (randomNumber < 500) {
    // resolve('Le nombre vaut ' + randomNumber + ' et il est strictement < 500')
    resolve(`Le nombre vaut ${randomNumber} et il est strictement < 500`);
  } else {
    // reject('Le nombre vaut ' + randomNumber + ' et il est strictement > 500')
    reject(`Le nombre vaut ${randomNumber} et il est strictement > 500`);
  }
});

p2.then(function (result) {
  return `Résultat then de P2 : ${result}`;
})
  .catch(function (error) {
    return `Résultat depuis catch de P2 : ${error}`;
  })
  // Attention s'exécute qu'on passe dans le then() ou catch() précédent car return dans la promesse invoque la méthode resolve()
  .then(function (final) {
    console.log("Résultat final", final);
  });
