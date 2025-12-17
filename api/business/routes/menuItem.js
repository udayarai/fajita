const express = require("express");

const tokenChecker = require("../../middleware/tokenChecker");

const MenuItemController = require("../controllers/menuItem");

const router = express.Router();

router.post("/", tokenChecker, MenuItemController.create);

module.exports = router;
