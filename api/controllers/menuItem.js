const {get} = require("mongoose");
const MenuItem  = require("../models/menuItem");


const create = async (req, res) => {
    const foodName = req.body.foodName;
    const restaurantId = req.body.restaurantId;
    const price = req.body.price;
    const quantity = req.body.quantity;
    const description = req.body.description;
    const category = req.body.category;
    const image = req.body.image;
    const ingredients = req.body.ingredients;

    

    // validation for mandatory fields
    if (!foodName || !restaurantId || price === null || quantity === null) {
        return res.status(400).json({ message: "Missing required menu item fields" });
    }

    const menuItem = new MenuItem({ foodName, restaurantId, price, quantity, description, category, image, ingredients });
    menuItem
        .save()
        .then((menuItem) => {
            console.log("MenuItem created, id:", menuItem._id.toString());
            res.status(201).json({ message: "OK", menuItem}); //return the created menu item
        })
        .catch((err) => {
            console.error(err);

            if (err.code === 11000) {
                return res.status(400).json({ message: "Menu item with the same name already exists for this restaurant" });
            }
            
            res.status(400).json({ message: "Something went wrong" });
        });
};


const MenuItemController = {
    create: create,
};
module.exports = MenuItemController;