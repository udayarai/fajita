const mongoose = require("mongoose");
const menuItem = require("../models/menuItem");

const RestaurantSchema = new mongoose.Schema({
  companyName: {type: String, required: true, trim: true},
  email: {type: String, required: true, trim: true},
  password: {type: String, required: true},
  address: {type: String, required: true, trim: true}, //just a postcode for now
  description: {type: String, trim: true},
  menu: [menuItem], 
  rating: {type: Number, default: null, min: 1, max: 5},
  labels: [{type: String, trim: true}] //they can chose multiple categories/labels such as burger, vegan, chinese, etc
});

const Restaurant = mongoose.model("Restaurant", RestaurantSchema);

module.exports = Restaurant;