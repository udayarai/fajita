const express = require("express");

const OrdersController = require("../controllers/orders");

const router = express.Router();

router.post("/", OrdersController.create);
router.get("/", OrdersController.getCustomerOrder);
// router.get("/all", OrdersController.getAllOrders);

router.get("/restaurant/:id/rating", OrdersController.getOrderRating)
router.post("/:id/rating", OrdersController.createOrderRating);
router.get("/:id", OrdersController.getOneOrder);
router.delete("/:id", OrdersController.deleteOrder);

module.exports = router;
