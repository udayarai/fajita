const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

// const / = require("./routes/");
// const / = require("./routes/");
// const authenticationRouter = require("./routes/authentication");
const restaurantRouter = require("./business/routes/restaurants");

const app = express();

// Allow requests from any client
// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
// docs: https://expressjs.com/en/resources/middleware/cors.html
app.use(cors());

// Parse JSON request bodies, made available on `req.body`
app.use(bodyParser.json());

// API Routes
// app.use("/", );
// app.use("/", tokenChecker, );
// app.use("/tokens", authenticationRouter);
app.use("/restaurants", restaurantRouter);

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
