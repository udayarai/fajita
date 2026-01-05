const express = require("express");

const tokenChecker = require("../middleware/tokenChecker");

const MenuItemController = require("../controllers/menuItem");

const router = express.Router();

router.get("/:restaurantId?", tokenChecker, MenuItemController.getAll);
router.post("/edit", tokenChecker, MenuItemController.edit);
router.delete("/remove", tokenChecker, MenuItemController.remove);
router.post("/", tokenChecker, MenuItemController.create);
router.patch("/", tokenChecker, MenuItemController.toggleAvailable);


module.exports = router;
