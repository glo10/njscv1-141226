process.loadEnvFile('.env')
console.log('process', process.arch, process.platform, process.version, process.env)
console.log('PORT', process.env.PORT, "ENV", process.env.NODE_ENV)
let domain = null
if(process.env.NODE_ENV === 'dev') {
    console.log('en dev')
    domain = 'localhost'
} else if(process.env.NODE_ENV === 'production') {
    console.log('autre que dev')
    domain = 'example.com'
}