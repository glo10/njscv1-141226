# Méthodologie passage http en https

## Protocole https

- Uniquement lorsque l'application est directement exposée sur Internet.
- Dans 90% des cas, l'application n'est pas exposée donc on utilise le protocole http à la place en local depuis le serveur.

## Démarche

1. Importer *createServer* depuis ***node:https***

2. Générer les certificats SSL ou les avoir à disposition dans un dossier

3. Modifier *createServer* pour lui un objet en premier paramètre avant la callback *(req, res)*
- cet objet contient une clé ***key*** et ***crt***
- la valeur de chaque clé = lecture du fichier contenant une partie des infos pour le certificat SSL

4. Lire les certificats en mode synchrone (bloquant) avec ***readFileSync*** avant de lancer le serveur

5. Uniquement en dev, changer le *console.log* dans la callack de listen le protocole http par https 