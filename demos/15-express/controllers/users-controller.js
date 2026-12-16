const usersModel = require('../models/users-model')
async function findAll(req, res, next) {
    usersModel.findAll()
    .then((users) => {
        res.render('users/list', { title: 'Page utilisateurs', users} );
    }).catch(() => {
        throw new Error('Impossible de récupérer les utilisateurs')
    })
}

async function findOne(req, res, next) {
    usersModel.findAll()
    .then((users) => {
       return users[0]
    }).catch(() => {
        throw new Error('Impossible de récupérer les utilisateurs')
    })
}

module.exports = {
    findAll,
    findOne
}