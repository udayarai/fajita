const express = require("express");

const OrdersController = require("../controllers/orders");

const router = express.Router();

router.post("/", OrdersController.create);

module.exports = router;