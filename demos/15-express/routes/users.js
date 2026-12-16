var express = require('express');
var router = express.Router();
const usersController = require('../controllers/users-controller')
const { checkLogin } = require('../middlewares/users-middleware')
/* GET users listing. */
router.get('/', usersController.findAll);
router.get(':login', checkLogin, usersController.findOne )

module.exports = router;
