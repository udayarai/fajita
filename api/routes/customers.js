const express = require("express");
const router = express.Router();

const tokenChecker = require("../middleware/tokenChecker");
const CustomerController = require("../controllers/customers");


router.post("/", CustomerController.create);
router.get("/", CustomerController.list);
router.patch("/updateCustomer", tokenChecker, CustomerController.updateCustomerInfo);
router.get("/getCustomerInfo", tokenChecker, CustomerController.getCustomerInfo);
router.get("/favourites", tokenChecker, CustomerController.getFavouriteRestaurants);
router.patch("/favourites", tokenChecker, CustomerController.toggleFavouriteRestaurant);


module.exports = router;
