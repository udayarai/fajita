const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  itemsOrdered: { type: String, required: true },
  total: { type: Number, required: true }, 
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true }, 
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true }, 
  createdAt: { type: Date, default: Date.now }, 
  serviceRating: { type: Number, required: true }, 
});

const Order = mongoose.model("Order", OrderSchema);

module.exports = Order;
