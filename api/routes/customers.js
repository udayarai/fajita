const express = require("express");
// const tokenChecker = require("../middleware/tokenChecker");

const CustomerController = require("../controllers/customers");

const router = express.Router();

router.post("/", CustomerController.create);
router.get("/", CustomerController.list);
router.patch("/updateCustomer", CustomerController.updateCustomerInfo);
router.get("/getCustomerInfo", CustomerController.getCustomerInfo);

module.exports = router;
