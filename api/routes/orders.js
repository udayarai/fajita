const express = require("express");

const OrdersController = require("../controllers/orders");

const router = express.Router();

router.post("/", OrdersController.create);
router.get("/", OrdersController.getCustomerOrder);
// router.get("/all", OrdersController.getAllOrders);
router.get("/:id", OrdersController.getOneOrder);
router.delete("/:id", OrdersController.deleteOrder);
router.post("/:id/rating", OrdersController.createOrderRating);

module.exports = router;
