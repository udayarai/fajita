const LocationSchema = require("./schemas/location.schema");
const mongoose = require("mongoose");
const bcrypt = require('bcrypt');
const SALT_WORK_FACTOR = 10; // Determines how computationally intensive the hashing is

const RestaurantSchema = new mongoose.Schema({
  companyName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  address: {
    postcode: { type: String, required: true, trim: true, uppercase: true },
  }, //just a postcode for now
  location: { type: LocationSchema, index: "2dsphere", required: true },
  description: { type: String, trim: true },
  // rating: { type: Number, default: null, min: 1, max: 5 },
  labels: [{ type: String, trim: true }], //they can chose multiple categories/labels such as burger, vegan, chinese, etc
  image: { type: String, default: "https://us.123rf.com/450wm/iconscart/iconscart2011/iconscart201105651/167199574-map-icon-for-website-design-and-desktop-envelopment-development-premium-pack.jpg?ver=6" }
});

//hash password before saving
RestaurantSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    const hash = await bcrypt.hash(this.password, salt);
    this.password = hash;
    next();
  } catch (error) {
    next(error);
  }
});

//method to compare passwords
RestaurantSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw error;
  }
};

const Restaurant = mongoose.model("Restaurant", RestaurantSchema);

//this generates an array of all fields in the above schema (i.e. companyName, email, password, etc)
const validFields = Object.keys(Restaurant.schema.paths).filter(
  (i) => !["_id", "__v"].includes(i)
);

module.exports = { Restaurant, validFields };
