var express = require("express");
var router = express.Router();
const { welcome, login } = require("../controllers/index-controller");

/* GET home page. */
router.get("/", welcome);
router.post("/login", login);

module.exports = router;
