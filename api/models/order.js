const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  itemsOrdered:  [{
        item: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
        foodName: {type: String, required: true},
        price: {type: Number, required: true},
        quantity: { type: Number, required: true, min: 1 },
        _id: false
    }],
  total: { type: Number, min: 0, required: true }, 
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true }, 
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true }, 
  createdAt: { type: Date, default: Date.now }, 
  serviceRating: { type: Number, min: 1, max: 5 }, 
  paymentStatus: {type: String, default: 'pending', enum: ['pending', 'complete'], required: true}
});

const Order = mongoose.model("Order", OrderSchema);

module.exports = Order;
