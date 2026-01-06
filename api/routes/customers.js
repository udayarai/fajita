const express = require("express");
const router = express.Router();

const CustomerController = require("../controllers/customers");


router.post("/", CustomerController.create);
router.get("/", CustomerController.list);

module.exports = router;
