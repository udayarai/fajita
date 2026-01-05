const LocationSchema = require("./schemas/location.schema");
const mongoose = require("mongoose");

const PostcodeSchema = new mongoose.Schema({
  postcode: { type: String, required: true, trim: true, uppercase: true },
  location: {
    type: LocationSchema,
    required: true,
  },
});

const Postcode = mongoose.model("Postcode", PostcodeSchema);

module.exports = Postcode;
