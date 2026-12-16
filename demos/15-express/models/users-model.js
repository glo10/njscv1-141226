async function findAll() {
    const result = await fetch('https://api.github.com/users')
    return await result.json()
}

module.exports = {
    findAll
}