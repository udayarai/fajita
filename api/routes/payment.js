const express = require("express");
const tokenChecker = require("../middleware/tokenChecker");

const PaymentController = require("../controllers/payment");

const router = express.Router();

router.post("/create-checkout-session", tokenChecker, PaymentController.createCheckoutSession);

module.exports = router;