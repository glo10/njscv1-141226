const p1 = new Promise(function (resolve, reject) {
  const randomNumber = Math.floor(Math.random() * 1000); // nombre entre 0 et 1000
  if (randomNumber < 500) {
    // resolve('Le nombre vaut ' + randomNumber + ' et il est strictement < 500')
    resolve(`Le nombre vaut ${randomNumber} et il est strictement < 500`);
  } else {
    // reject('Le nombre vaut ' + randomNumber + ' et il est strictement > 500')
    reject(`Le nombre vaut ${randomNumber} et il est strictement > 500`);
  }
});

p1.then(function (data) {
  console.log("data resolve", data);
}).catch(function (error) {
  console.error("Error reject", error);
});

const p2 = p1
const p3 = p2.then(function(result) {
    return `Résultat depuis P2 : ${result}`
}).catch(function (error) {
   return `Erreur depuis P2 : ${error}`
});

p3.then(function(final) {
    console.log('P3', final)
}).catch(function (finalError) {
  console.error("P3 erreur", finalError);
});


