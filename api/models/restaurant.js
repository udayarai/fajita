const LocationSchema = require("./schemas/location.schema");
const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
  companyName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  address: {
    postcode: { type: String, required: true, trim: true, uppercase: true },
  }, //just a postcode for now
  location: { type: LocationSchema, index: "2dsphere", required: true },
  description: { type: String, trim: true },
  rating: { type: Number, default: null, min: 1, max: 5 },
  labels: [{ type: String, trim: true }], //they can chose multiple categories/labels such as burger, vegan, chinese, etc
});

const Restaurant = mongoose.model("Restaurant", RestaurantSchema);

//this generates an array of all fields in the above schema (i.e. companyName, email, password, etc)
const validFields = Object.keys(Restaurant.schema.paths).filter(
  (i) => !["_id", "__v"].includes(i)
);

module.exports = { Restaurant, validFields };
