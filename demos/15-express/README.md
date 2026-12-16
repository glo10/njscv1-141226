# Travailler avec un projet crée via express CLI

1. Définir nos routes dans /routes/  et l'exporter => créer un router
- La règle : 1 router par thématique donc 1 router peut gérér 1 ou plusieurs routes
- Fonctionnement : cf. schéma du cours

2. Importer notre router dans app.js

3. Associer le router à une route base à l'aide de `app.use('/nom_de_la_base')`

4. Gestion de vos routes depuis le router (/routes) avec les méthodes :
- router.get()
- router.post()
- router.put()
- router.delete()