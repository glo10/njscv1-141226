function checkLogin(req, res, next) {
    if(req.params.login) {
        // Traitement supplémentaire
        next()
    } else {
        throw new Error('Login obligatoire')
    }
}

module.exports = {
    checkLogin
}