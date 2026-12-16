const express = require("express");
const { findAll, findOne } = require("../controllers/users-controller");
const { checkLoginMiddleware } = require("../middlewares/users-middleware");
const router = express.Router();

// Vérification id portée locale pour les routes de ce router à privilégier
router.param('id', async (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    next(new Error('id must be a number > 0'))
  } else {
    next()
  }
});

router.get("/", findAll);
router.get("/:login", checkLoginMiddleware,  findOne);

module.exports = router;
