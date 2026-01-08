const express = require("express");

const OrdersController = require("../controllers/orders");
const tokenChecker = require("../middleware/tokenChecker");

const router = express.Router();

router.post("/", tokenChecker, OrdersController.create);
router.get("/", tokenChecker, OrdersController.getCustomerOrder);
// router.get("/all", OrdersController.getAllOrders);

router.get("/restaurant/:id/rating", OrdersController.getOrderRating)
router.post("/:id/rating", OrdersController.createOrderRating);
router.get("/:id", OrdersController.getOneOrder);
router.delete("/:id", OrdersController.deleteOrder);

module.exports = router;
