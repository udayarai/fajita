const express = require("express");
const WebhookController = require("../controllers/webhook");

const router = express.Router();

router.post(
    "/stripe",
    express.raw({ type: "application/json" }), // Stripe requires RAW body
    WebhookController.stripeWebhook
);

module.exports = router;
