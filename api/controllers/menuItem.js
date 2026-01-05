const { get } = require("mongoose");
const MenuItem = require("../models/menuItem");
const { generateToken } = require("../lib/token");

const create = async (req, res) => {
    const foodName = req.body.foodName;
    const restaurantId = req.user_id;
    const price = req.body.price;
    const description = req.body.description;
    const category = req.body.category;
    const image = req.body.image;
    const ingredients = req.body.ingredients;

    // validation for mandatory fields
    if (!foodName || !restaurantId || price === null) {
        return res.status(400).json({ message: "Missing required menu item fields" });
    }

    const menuItem = new MenuItem({ foodName, restaurantId, price, description, category, image, ingredients });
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

//checking if they've tried to send an empty string
const hasEmptyValues = (updates) => {
    return Object.values(updates).some((update) => {
        if (update instanceof Array) {
            return update.some(ing => ing.trim() === "") || update.length < 1;
        }
        if (typeof update === "number") {
            return update === 0;
        }

        return update.trim() === "";
    });
}

const edit = async (req, res) => {
    const updates = req.body.updates;
    const menuItemId = req.body.menuItemId;
    const restaurantId = req.user_id;
    
    if (hasEmptyValues(updates)) {
        return res.status(400).json({
            message:
            "Values cannot be empty.",
        });
    }

    let menuItem;
    try {
        menuItem = await MenuItem.findByIdAndUpdate(menuItemId, updates, {new: true});
    } catch (err) {
        console.error(err);
        return res.status(400).json({ message: "Something went wrong" });
    }

    if (!menuItem) {
        return res.status(404).json({ message: "Menu item could not be found" });
    }

    const token = generateToken(restaurantId);
    return res.status(200).json({ message: "Menu item successfully updated", menuItem, token });
};

const remove = async (req, res) => {
    const menuItemId = req.body.menuItemId;
    const restaurantId = req.user_id;

    let menuItem;
    try {
        menuItem = await MenuItem.findByIdAndDelete(menuItemId);
    } catch (err) {
        console.error(err);
        return res.status(400).json({ message: "Something went wrong" });
    }

    if (!menuItem) {
        return res.status(404).json({ message: "Menu item could not be found" });
    }

    const token = generateToken(restaurantId);
    return res.status(200).json({ message: "Menu item successfully deleted", token });
};

//get all menu items for a restaurant
const getAll = async (req, res) => {
    const restaurantId = req.params.restaurantId;

    if (!restaurantId) {
        return res.status(400).json({ message: "Missing restaurantId" });
    }

    try {
        const menuItems = await MenuItem.find({ restaurantId: restaurantId, available: true });
        res.status(200).json({ menuItems: menuItems });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong" }); //server error 500
    }
};

const toggleAvailable = async (req, res) => {
    const menuItemId = req.body.menuItemId;
    const availableStatus = req.body.toggleStatus;

    if (!menuItemId || typeof availableStatus !== "boolean") {
        return res.status(400).json({message: "Missing menuItemId or toggleStatus"});
    }

    try {
        await MenuItem.findByIdAndUpdate(menuItemId, {available: availableStatus});
        return res.status(200).json({ message: "Available status successfully updated"});
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Something went wrong" }); //server error 500
    }
};

const MenuItemController = {
    create,
    getAll,
    edit,
    remove,
    toggleAvailable
};
module.exports = MenuItemController;
