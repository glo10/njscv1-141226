console.log("Début");
const input = document.querySelector("input");
const btn = document.querySelector("button");
input.addEventListener("input", function (event) {
  console.log("lettre tapé", event.data);
  console.log("valeur au complet", event.target.value);
});
btn.addEventListener('click', btnCallbackFunction)

function btnCallbackFunction(e) {
    console.log('événement click', e)
}
console.log("Fin");
