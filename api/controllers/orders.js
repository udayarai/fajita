const Order = require("../models/order");
const Restaurant = require("../models/restaurant")

function create(req, res) {
  const itemsOrdered = req.body.itemsOrdered;
  const total = req.body.total;
  const restaurantId = req.body.restaurantId;
  const customerId = req.user_id;
  const createdAt = req.body.createdAt;

  const order = new Order({
    itemsOrdered,
    total,
    restaurantId,
    customerId,
    createdAt,
  });
  order
    .save()
    .then((order) => {
      res.status(201).json({ message: "Order created", orderId: order._id.toString() });
    })
    .catch((err) => {
      console.error(err);
      res.status(400).json({ message: "Something went wrong" });
    });
}

async function getCustomerOrder(req, res) { //find all customer orders
  try {
    const customerID = req.user_id
    const orders = await Order.find({ customerId: customerID })

    if (orders.length === 0) {
      return res.status(404).json({ message: "No orders found for customer" });
    }

    return res.status(200).json(
      orders.map(order => ({
        orderId: order._id,
        itemsOrdered: order.itemsOrdered,
        total: order.total,
        restaurantId: order.restaurantId,
        customerId: order.customerId,
        serviceRating: order.serviceRating,
        createdAt: order.createdAt.toISOString().split("T")[0],
      }))
    )} catch (err) {
      console.error(err);
      return res.status(400).json({message: "Something went wrong"});
    }
  }

// async function getAllOrders(req, res) { //find all orders
//   try {
//     const orders = await Order.find()

//     if (orders.length === 0) {
//       return res.status(404).json({ message: "No orders found" });
//     }

//     return res.status(200).json(
//       orders.map(order => ({
//         orderId: order._id,
//         itemsOrdered: order.itemsOrdered,
//         total: order.total,
//         restaurantId: order.restaurantId,
//         customerId: order.customerId,
//         createdAt: order.createdAt.toISOString().split("T")[0],
//       }))
//     )} catch (err) {
//       console.error(err);
//       return res.status(400).json({message: "Something went wrong"});
//     }
//   }

async function getOneOrder(req, res) { //find one order by orderID
  try {
    const orderID = req.params.id;
    const orderInfo = await Order.findById(orderID)

    if (!orderInfo) {
      return res.status(404).json({ message: "This order doesn't exist" });
    }

    return res.status(200).json({
      orderId: orderInfo._id,
      itemsOrdered: orderInfo.itemsOrdered,
      total: orderInfo.total,
      restaurantId: orderInfo.restaurantId,
      customerId: orderInfo.customerId,
      serviceRating: orderInfo.serviceRating,
      createdAt: orderInfo.createdAt.toISOString().split("T")[0]
    })
    } catch (err) {
      console.error(err);
      return res.status(400).json({message: "Something went wrong"});
    }
  }

async function deleteOrder(req, res) { //to use when a restaurant owner wants to delete an order
  try {
    const orderID = req.params.id;
    const orderInfoToDelete = await Order.findByIdAndDelete({ _id: orderID })

    if (!orderInfoToDelete) {
      return res.status(404).json({ message: "This order doesn't exist" });
    }

    return res.status(200).json({message: "Order deleted successfully"})
    } catch (err) {
      console.error(err);
      return res.status(400).json({message: "Something went wrong"});
    }
  }

async function createOrderRating(req, res) {
  try {
    const orderID = req.params.id;
    const { serviceRating } = req.body;

    const order = await Order.findById(orderID);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.serviceRating !== undefined) {
      return res.status(400).json({ message: "Order already rated" });
    }

    order.serviceRating = Number(serviceRating);
    await order.save();

    return res.status(200).json({ message: "Rating received" });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: "Something went wrong" });
  }
}

async function getOrderRating(req, res) {
  console.log("getorderating hit", req.params.id)
  try {
    const restaurantId = req.params.id;

    const orders = await Order.find({
      restaurantId: restaurantId,
      serviceRating: { $exists: true}
    }).select("serviceRating createdAt");

    if (!orders) {
      console.log(orders)
      return res.status(404).json({message: "No ratings found"})
    }

    return res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({message: "Something went wrong"})
  }
}

const OrdersController = {
  create,
  getCustomerOrder,
  // getAllOrders,
  getOneOrder,
  deleteOrder,
  createOrderRating,
  getOrderRating
};

module.exports = OrdersController;
