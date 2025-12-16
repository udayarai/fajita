//This is temporary for testing, until Udaya's menuItem is pushed

const mongoose = require("mongoose");

const menuItem = new mongoose.Schema({
  foodName: {type: String}, 
  restaurantId: {type: String}, 
  price: {type: Number}, 
  description: {type: String}, 
  ingredients: [{type: String}]
});

module.exports = menuItem;