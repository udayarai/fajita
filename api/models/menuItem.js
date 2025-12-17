const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
    foodName: {type: String, required: true, trim: true},
    restaurantId: {type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true},
    price: {type: Number, required: true, min: 0},
    quantity: {type: Number, required: true, default: 0,min: 0},
    description: {type: String, trim: true},
    category: {type: String, trim: true},
    image: {type: String},
    ingredients: {
        type: [
            {
                ingredientName: {type: String, trim: true}        
            },
        ],
        default: []
    }
});

//this ensures that each restaurant cannot have two menu items with the same name
menuItemSchema.index({restaurantId: 1, foodName: 1}, {unique: true});

const menuItem = mongoose.model("MenuItem", menuItemSchema);

module.exports = menuItem;