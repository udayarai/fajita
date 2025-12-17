const express = require("express");
const router = express.Router();
const tokenChecker = require("../../middleware/tokenChecker");
const RestaurantController = require("../controllers/restaurants");

router.post("/login", tokenChecker, RestaurantController.logIn); //restaurant sign in
router.post("/new", RestaurantController.create); //restaurant sign up
// router.post("/menuitem/new", tokenChecker, RestaurantController.addMenuItem); //restaurant add new menu item

module.exports = router;
