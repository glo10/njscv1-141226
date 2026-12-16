import { readFile, writeFile } from 'node:fs'
import { EventEmitter } from 'node:events'
import { log } from 'node:console'
const myEvent = new EventEmitter()
const users = [
    {
        id: 1,
        name: 'Alice'
    },
        {
        id: 2,
        name: 'Bob'
    }
]

myEvent.on('writeOK', ({ path, encoding}) => {
    readFile(path, { encoding }, (err, content) => {
        if(!err) log('lecture du contenu après émission de l\'event writeOK', content)
    })
})

writeFile('users.json', JSON.stringify(users, null, 2), function(error) {
    if(!error) {
        console.log('Ecriture Ok et emit("writeOK") pour la lecture')
        myEvent.emit('writeOK', { path: 'users.json', encoding: 'utf8'})
    }
})