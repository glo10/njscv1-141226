# Correction exercice 3.1 : lecture/écriture

## Lancement du projet


```javascript
npm run dev
```

#### Transformation callback/promise vis-versa

- [cf. la demo à venir avec callbackify]()
- [cf. la demo à venir avec promisify]()

---

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/3.1

#### `exercices/corrections/3.1/data.mjs`

```javascript
export const HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lecture/écriture avec Node</title>
</head>
<body>
  <h1>Module fs</h1>
</body>
</html>
`;
```

#### `exercices/corrections/3.1/files.js`

```javascript
import { writeFile, readFile } from "node:fs/promises";
import { HTML } from "./data.mjs";

export async function myWriteFile(filename="index.html", content = HTML) {
    return writeFile(filename, content)
    .then(() => `${filename} created`)
    .catch(() => `Can't write ${filename}`);
}

export async function myReadFile(filename="index.html", options = { encoding: "utf-8" }) {
    return readFile(filename, options)
};

```

#### `exercices/corrections/3.1/index.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lecture/écriture avec Node</title>
</head>
<body>
  <h1>Module fs</h1>
</body>
</html>
```

#### `exercices/corrections/3.1/index.js`

```javascript
import { createServer } from "node:http";
import { myReadFile } from "./files.js";

createServer((req, res) => {
  const { method, url } = req;
  if (method === "GET" && url === "/") {
    myReadFile('./index.html')
    .then((content) => {
      res.end(content);
    });
    // res.end('Hello')
  } else {
    res.end("NOT FOUND");
  }
}).listen(3100);

```

#### `exercices/corrections/3.1/package.json`

```json
{
  "name": "3.1",
  "version": "1.0.0",
  "description": "Exercise 3.1 read and write file",
  "main": "index.mjs",
  "scripts": {
    "dev": "node --watch index.mjs"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module"
}

```

<!-- END AUTO-GENERATED -->