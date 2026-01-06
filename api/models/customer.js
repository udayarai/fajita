const LocationSchema = require("./schemas/location.schema");
const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: false, trim: true },
  password: { type: String, required: true, trim: true },
  address: {
    postcode: { type: String, trim: true, uppercase: true },
  },
  location: {
    type: LocationSchema,
  },
  bankDetails: [
    {
      nameOnCard: { type: String, required: false, trim: true },
      cardNumber: {
        type: String,
        match: /^\d{16}$/,
        required: false,
        trim: true,
      },
      securityCode: {
        type: String,
        match: /^\d{3}$/,
        required: false,
        trim: true,
      },
      expiryMonth: {
        type: Number,
        min: 1,
        max: 12,
        required: false,
        trim: true,
      },
      expiryYear: { type: Number, required: false, trim: true },
    },
  ],
  orders: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: false },
  ],
});

const Customer = mongoose.model("Customer", CustomerSchema);

module.exports = Customer;
