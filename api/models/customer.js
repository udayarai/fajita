const LocationSchema = require("./schemas/location.schema");
const mongoose = require("mongoose");
const bcrypt = require('bcrypt');
const SALT_WORK_FACTOR = 10; // Determines how computationally intensive the hashing is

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
    favourites: [ { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" } ],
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

//hash password before saving
CustomerSchema.pre('save', async function(next) {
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

// method to compare passwords
CustomerSchema.methods.comparePassword = async function(candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw error;
    }
};

const Customer = mongoose.model("Customer", CustomerSchema);

module.exports = Customer;
