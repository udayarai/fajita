const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
  companyName: {type: String, required: true, trim: true},
  password: {type: String, required: true},
  email: {type: String, required: true, trim: true},
  address: {type: String, required: true, trim: true}, //just a postcode for now
  orders: [{type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  description: {type: String, required: true, trim: true},
  menu: [{type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" }],
  rating: {type: Number, default: null, min: 1, max: 5},
  labels: [{type: String, trim: true}] //they can chose multiple categories/labels such as burger, vegan, chinese, etc
});

const Restaurant = mongoose.model("Restaurant", RestaurantSchema);

module.exports = Restaurant;