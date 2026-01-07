const express = require("express");
const router = express.Router();
const tokenChecker = require("../middleware/tokenChecker");
const RestaurantController = require("../controllers/restaurants");

router.post("/login", RestaurantController.logIn); //restaurant sign in
router.post("/new", RestaurantController.create); //restaurant sign up
router.patch("/updateinfo", tokenChecker, RestaurantController.updateRestaurantInfo);
router.get("/menuitems", tokenChecker, RestaurantController.getRestaurantMenuItems);
router.get("/orderhistory", tokenChecker, RestaurantController.getRestaurantOrderHistory);
router.get("/info", tokenChecker, RestaurantController.getRestaurantInfo);
router.get("/", RestaurantController.getRestaurants);
router.get("/:postcode", RestaurantController.getNearbyRestaurants);

module.exports = router;
