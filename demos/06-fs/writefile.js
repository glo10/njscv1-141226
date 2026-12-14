import { writeFile } from 'node:fs'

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
writeFile('users.json', JSON.stringify(users, null, 2), function(error) {
    if(!error) console.log('OK')
})