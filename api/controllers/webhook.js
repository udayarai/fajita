const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/order");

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

    await Order.findOneAndUpdate(
      { _id: session.metadata.orderId, paymentStatus: "pending" },
      {
        paymentStatus: "complete",
      }
    );
  }

  res.status(200).send("Received"); //send response to stripe
};

const WebhookController = {
  stripeWebhook,
};

module.exports = WebhookController;
