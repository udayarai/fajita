const express = require("express");
const tokenChecker = require("../middleware/tokenChecker");

const CustomerController = require("../controllers/customers");

const tokenChecker = require("../middleware/tokenChecker");

const router = express.Router();

router.post("/", CustomerController.create);
router.get("/", CustomerController.list);
router.patch("/updateCustomer", tokenChecker, CustomerController.updateCustomerInfo);
router.get("/getCustomerInfo", tokenChecker, CustomerController.getCustomerInfo);

module.exports = router;
