import express from 'express'

import indexRouter from './routes/index-router.js'
import  teamsRouter from './routes/team-router.js'
import { connect } from './models/connect.js';

const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: false }));
if(process.env.NODE_ENV === "dev") {
  app.use((_, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
  });
}
// pour isoler les tests avec une connexion à une autre bdd dédié à celle-ci sans polluer la BDD de dev
if(process.env.NODE_ENV === 'dev' || process.env.NODE_ENV === 'production') {
  await connect()
}
app.use('/', indexRouter);
app.use('/v3/teams', teamsRouter);

export default app
