const Order = require("../models/order");

function create(req, res) {
    const itemsOrdered = req.body.itemsOrdered
    const total = req.body.total
    const restaurantId = req.body.restaurantId
    const customerId = req.user_id
    const createdAt = req.body.createdAt

    const order = new Order({ itemsOrdered, total, restaurantId, customerId, createdAt });
      order
        .save()
        .then((order) => {
          console.log("Order created for customerId:", customerId, "OrderId:", order._id.toString());
          res.status(201).json({ message: "OK" });
        })
        .catch((err) => {
          console.error(err);
          res.status(400).json({ message: "Something went wrong" });
        });
    }
    
    const OrdersController = {
      create: create,
    };
    
    module.exports = OrdersController;
    