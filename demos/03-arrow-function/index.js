// notation classique
function me() {
    console.log('this classique', this)
}
// arrow function
const arrowMe = () => {
    console.log('this arrow', this)
}

me()
arrowMe()

