import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'

/**
 * Diff join et resolve
 *  join : concatène les chémins sans forcément retourner un chémin absolue
 *  resolve : concatène les chémins et retourne un chémin absolue
 */
const urlToPath = fileURLToPath(import.meta.url)
const utilsPath = dirname(urlToPath)
const srcPath = resolve(utilsPath, '..')
export const rootPath = resolve(utilsPath, '..', '..')
export const publicDir = join(rootPath, 'public')
const cssDir = join(publicDir, 'css')
export const htmlDir = join(cssDir, '..', 'html')
const jsDir = resolve(rootPath, 'public', 'js')

console.log('urlToPath', urlToPath)
console.log("utilsPath", utilsPath)
console.log("srcPath", srcPath)
console.log('rootPath', rootPath)
