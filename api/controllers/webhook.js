const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/order");
const { sendEmailConfirmation } = require("../services/email");

const stripeWebhook = async (req, res) => {
  let event;

  //verify that the data coming in is from stripe
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return res.status(400).send(`Webhook Error: ${err}`);
  }

  //create order if session is completed
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    try {
      await Order.findOneAndUpdate(
        { _id: session.metadata.orderId, paymentStatus: "pending" },
        { paymentStatus: "complete" }
      );
      console.log("Webhook triggered and order successfully created.");
    } catch (err) {
      console.error("Error creating order:", err);
      return res.status(500).send("Internal Server Error");
    }
    sendEmailConfirmation(session.metadata.orderId);
  }
  res.status(200).send("Received"); //send response to stripe
};

const WebhookController = {
  stripeWebhook,
};

module.exports = WebhookController;
