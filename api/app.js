const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const customerRouter = require("./routes/customers");
const menuItemRouter = require("./routes/menuItem");
const restaurantRouter = require("./routes/restaurants");
const orderRouter = require("./routes/orders");
const authenticationRouter = require("./routes/authentication");
const cloudinaryRouter = require("./routes/cloudinary");
const tokenChecker = require("./middleware/tokenChecker");
const paymentRouter = require("./routes/payment");
const webhookRouter = require("./routes/webhook");

const app = express();

// Allow requests from any client
// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
// docs: https://expressjs.com/en/resources/middleware/cors.html
app.use(cors());

//because we use express.raw() for webhooks must be mounted before bodyParser.json()
app.use("/webhooks", webhookRouter);

// Parse JSON request bodies, made available on `req.body`
app.use(bodyParser.json());

// API Routes
app.use("/customers", customerRouter);
app.use("/menuItem", menuItemRouter);
app.use("/restaurants", restaurantRouter);
app.use("/orders", tokenChecker, orderRouter);
app.use("/tokens", authenticationRouter);
app.use("/payment", paymentRouter);
app.use("/upload", cloudinaryRouter);


// 404 Handler
app.use((_req, res) => {
  res.status(404).json({ err: "Error 404: Not Found" });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  if (process.env.NODE_ENV === "development") {
    res.status(500).send(err.message);
  } else {
    res.status(500).json({ err: "Something went wrong" });
  }
});

module.exports = app;
