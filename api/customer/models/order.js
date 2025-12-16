const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  itemsOrdered:  {
        itemId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true,},
        name: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
      },
  total: { type: Number, min: 0, required: true }, 
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true }, 
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true }, 
  createdAt: { type: Date, default: Date.now }, 
  serviceRating: { type: Number, required: true, min: 1, max: 5 }, 
});

const Order = mongoose.model("Order", OrderSchema);

module.exports = Order;
