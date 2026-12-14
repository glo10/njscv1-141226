function addFullname(firstname, lastname) {
    console.log('this avant', this)
    this.firstname = firstname
    this.lastname = lastname
    console.log('this après : ', this)
}

const john = {
    isAdmin: true,
    age: 45
}

const alice = {
    firstname: 'hola',
    lastname: 'hello',
    birthday: new Date('2000-01-01')
}

const charlotte = {
    age: 45
}

console.log('-----appel natif----')
addFullname('John', 'Doe')
console.log('-----appel avec call----')
addFullname.call(john, 'John', 'Doe')
console.log('-----appel avec apply----')
addFullname.apply(alice, ['Alice', 'Bob'])
const charlotteBind = addFullname.bind(charlotte, 'Charlotte', 'Dean')
console.log('-----appel bind----')
charlotteBind()