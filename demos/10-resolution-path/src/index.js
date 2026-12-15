import { readFile } from 'node:fs'
import { htmlDir } from './utils/my-path.js'
import { join } from 'node:path'

const indexHtmlFilename = join(htmlDir, 'index.html')
readFile(indexHtmlFilename, (err, data) => {
    if(err) console.error('Erreur lecture', err)
    else console.log('contenu', data.toString() )
} )