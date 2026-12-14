console.log("Début");
const input = document.querySelector("input");
const btn = document.querySelector("button");
// 1. Asynchrone avec les callbacks function
input.addEventListener("input", function (event) {
  console.log("lettre tapé", event.data);
  console.log("valeur au complet", event.target.value);
});
btn.addEventListener('click', btnCallbackFunction)

function btnCallbackFunction(e) {
    console.log('événement click', e)
}
// 2. Asynchrone avec les timers
setTimeout(function() {
    console.log('Exécution après au moins 5secs')
}, 5000)

setInterval(function(){
    console.log('Exécution à chaque 3secs (au moins)')
}, 3000)

// 3. Asynchrone avec les promesses cf. demos/01-promesses/

console.log("Fin");
