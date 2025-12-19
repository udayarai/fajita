const { get } = require("mongoose");
const MenuItem = require("../models/menuItem");


const create = async (req, res) => {
    const foodName = req.body.foodName;
    const restaurantId = req.user_id;
    const price = req.body.price;
    const quantity = req.body.quantity;
    const description = req.body.description;
    const category = req.body.category;
    const image = req.body.image;
    const ingredients = req.body.ingredients;

    console.log(restaurantId);

    // validation for mandatory fields
    if (!foodName || !restaurantId || price === null || quantity === null) {
        return res.status(400).json({ message: "Missing required menu item fields" });
    }

    const menuItem = new MenuItem({ foodName, restaurantId, price, quantity, description, category, image, ingredients });
    menuItem
        .save()
        .then((menuItem) => {
            console.log("MenuItem created, id:", menuItem._id.toString());
            res.status(201).json({ message: "OK", menuItem }); //return the created menu item
        })
        .catch((err) => {
            console.error(err);

            if (err.code === 11000) {
                return res.status(400).json({ message: "Menu item with the same name already exists for this restaurant" });
            }

            res.status(400).json({ message: "Something went wrong" });
        });
};

//get all menu items for a restaurant
const getAll = async (req, res) => {
    const restaurantId = req.params.restaurantId;

    if (!restaurantId) {
        return res.status(400).json({ message: "Missing restaurantId" });
    }

    try {
        const menuItems = await MenuItem.find({ restaurantId: restaurantId });
        res.status(200).json({ menuItems: menuItems });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong" }); //server error 500
    }
};


const MenuItemController = {
    create: create,
    getAll: getAll
};
module.exports = MenuItemController;