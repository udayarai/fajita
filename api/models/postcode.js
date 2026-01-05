const mongoose = require("mongoose");

const PostcodeSchema = new mongoose.Schema({
  postcode: { type: String, required: true, trim: true, uppercase: true },
  lat: { type: Number, required: true, min: -90, max: 90 },
  lng: { type: Number, required: true, min: -180, max: 180 },
  location: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true },
  },
});

PostcodeSchema.pre("validate", function (next) {
  if (typeof this.lat === "number" && typeof this.lng === "number") {
    this.location = {
      type: "Point",
      coordinates: [this.lng, this.lat],
    };
  }
  next();
});
PostcodeSchema.index({ location: "2dsphere" });

const Postcode = mongoose.model("Postcode", PostcodeSchema);

module.exports = Postcode;
