const { Restaurant, validFields } = require("../models/restaurant");
const { generateToken } = require("../lib/token");
const isValid = require("../utilities/isValid");
const Order = require("../models/order");
const menuItem = require("../models/menuItem");
const { getOrCreatePostcode } = require("../services/postcode");
const { getRestaurantsInProximity } = require('../services/restaurant');

const create = async (req, res) => {
  const companyName = req.body.companyName && req.body.companyName.trim(); //only trim if it exists, to prevent error
  const email = req.body.email && req.body.email.trim();
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;
  const postcode = req.body.postcode && req.body.postcode.trim().toUpperCase(); // changing it to postcode will manage frontend, we can then start adding further address lines later to the model for location precision.
  const labels = req.body.labels;

  if (!companyName || !email || !password || !confirmPassword || !postcode) {
    return res.status(400).json({
      message:
        "Body must contain: companyName, email, password, confirmPassword, postcode",
    });
  }

  const existingRestaurant = await Restaurant.findOne({ email });

  if (existingRestaurant) {
    return res.status(401).json({ message: "Email is already taken" });
  }

  if (password !== confirmPassword) {
    return res.status(401).json({ message: "Passwords do not match" });
  }

  if (!isValid(password)) {
    return res.status(401).json({
      message:
        "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+",
    });
  }

  const postcodeData = await getOrCreatePostcode(postcode);

  let restaurant = new Restaurant({
    companyName,
    email,
    password,
    address: { postcode: postcodeData.postcode },
    location: postcodeData.location,
    labels,
  });

  try {
    restaurant = await restaurant.save();
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  const token = generateToken(restaurant._id);
  return res
    .status(201)
    .json({ message: "Restaurant successfully registered", token });
};

const logIn = async (req, res) => {
  const email = req.body.email && req.body.email.trim();
  const password = req.body.password;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Body must contain: email, password" });
  }

  let restaurant;

  try {
    restaurant = await Restaurant.findOne({ email, password });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (!restaurant) {
    console.log("Auth Error: Restaurant not found");
    return res.status(401).json({ message: "Restaurant not found" });
  }

  if (restaurant.password !== password) {
    console.log("Auth Error: Password is incorrect");
    return res.status(401).json({ message: "Password is incorrect" });
  }

  const token = generateToken(restaurant._id);
  return res.status(201).json({ message: "Logged in successfully", token });
};

//checking if they've tried to send an empty string
const hasEmptyValues = (updates) =>
  Object.values(updates).some((update) => update.trim() === "");

//checking if they want to update their password
const isUpdatingPassword = (updates) =>
  Object.keys(updates).includes("password");

const getPostcode = async (postcodeString) => {
  const postcode = postcodeString.trim().toUpperCase();
  const postcodeData = await getOrCreatePostcode(postcode);

  if (!postcodeData) {
    return false //invalid postcode
  }
  
  return {
    address: { postcode: postcodeData.postcode },
    location: postcodeData.location
  }
};

const getChanges = async (updates, restaurantId) => {
  const changes = {};
  const currentDetails = await Restaurant.findById(restaurantId);

  if (updates.labels) {
    updates.labels = updates.labels.split(",");
  }


  Object.keys(updates).forEach((item) => {
    if (item === "postcode") {
      if (currentDetails.address.postcode !== updates.postcode) {
        changes.address = {
          postcode: updates.postcode
        };
      }
    } else {
      if (
        currentDetails[item] &&
        String(updates[item]) !== String(currentDetails[item])
      ) {
        changes[item] = updates[item];
      }
    }
  });

  if (Object.keys(changes).length === 0) {
    return false;
  }

  return changes;
};

//after researching, it seems it's better to have a central function to handle all account changes, but obvs with appropriate validation
const updateRestaurantInfo = async (req, res) => {
  const updates = req.body;
  const restaurantId = req.user_id; //req.user_id is coming directly from the tokenChecker middleware

  if (hasEmptyValues(updates) || !updates) {
    return res.status(400).json({
      message: "Values cannot be empty",
    });
  }

  if (isUpdatingPassword(updates) && !isValid(updates.password)) {
    return res.status(400).json({
      message:
        "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+",
    });
  }

  const changes = await getChanges(updates, restaurantId);

  if (!changes) { //user has pressed submit but not changed anything, or changed something but then changed it back
    const token = generateToken(restaurantId);
    return res.status(200).json({ message: "No changes made", token });
  }

  if (changes.address) { //user is updating postcode
    const postcodeData = await getPostcode(changes.address.postcode);

    if (!postcodeData) {
      return res.status(400).json({ message: "Must be a valid postcode" });
    }

    changes.address = postcodeData.address;
    changes.location = postcodeData.location;
  }

  try {
    await Restaurant.findByIdAndUpdate(restaurantId, changes);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  const token = generateToken(restaurantId);
  return res
    .status(201)
    .json({ message: "Restaurant successfully updated", token });
};

const getRestaurantInfo = async (req, res) => {
  const restaurantId = req.user_id;
  let restaurant;

  try {
    restaurant = await Restaurant.findById(
      restaurantId,
      "companyName email address.postcode location description rating labels image"
    );
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (!restaurant) {
    //don't think it's even possible for this to occur but just incase
    return res
      .status(404)
      .json({ message: "Your restaurant details could not be found" });
  }

  const token = generateToken(restaurantId);
  return res.status(200).json({ restaurant, token });
};

const getRestaurantOrderHistory = async (req, res) => {
  const restaurantId = req.user_id;
  let orders;

  try {
    orders = await Order.find({ restaurantId }).sort("-createdAt");
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (orders.length === 0) {
    return res.status(404).json({ message: "No orders found" });
  }

  const token = generateToken(restaurantId);
  return res.status(200).json({ orders, token });
};

const getRestaurantMenuItems = async (req, res) => {
  const restaurantId = req.user_id;
  let menuItems;

  try {
    menuItems = await menuItem.find({ restaurantId });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (menuItems.length === 0) {
    return res.status(404).json({ message: "No menu items found" });
  }

  const token = generateToken(restaurantId);
  return res.status(200).json({ menuItems, token });
};

const getRestaurants = async (req, res) => {
  let restaurants;

  try {
    restaurants = await Restaurant.find().select("-password -email");
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (restaurants.length === 0)
    return res.status(404).json({ message: "No resturants found" });

  return res.status(200).json({ restaurants });
};

const getNearbyRestaurants = async (req, res) => {

  const rawPostcode = req.params.postcode;

  if(!rawPostcode) return res.status(400).json({message: 'Postcode required'})
  
  const postcode = rawPostcode.trim().toUpperCase();
  
  const postcodeData = await getOrCreatePostcode(postcode); 

  if(!postcodeData) return res.status(200).json({"restaurants":[]});

  const restaurants = await getRestaurantsInProximity({origin: postcodeData.location});

  return res.status(200).json({restaurants});
}

const RestaurantsController = {
  create,
  logIn,
  updateRestaurantInfo,
  getRestaurantOrderHistory,
  getRestaurantMenuItems,
  getRestaurantInfo,
  getRestaurants,
  getNearbyRestaurants,
};

module.exports = RestaurantsController;
