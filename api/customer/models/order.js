const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  itemsOrdered: { type: int, required: true },
  total: { type: int, required: true }, 
  restaurantId: { type: int, required: true }, 
  customerId: { type: int, required: true }, 
  createdAt: { type: Date, default: Date.now }, 
  serviceRating: { type: int, required: true }, 
});

const Order = mongoose.model("User", OrderSchema);

module.exports = Order;
