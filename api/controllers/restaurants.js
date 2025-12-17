const Restaurant = require("../models/restaurant");
const menuItem = require("../models/menuItem");
const {generateToken} = require("../lib/token");

const create = async (req, res) => {
  const companyName = req.body.companyName && req.body.companyName.trim(); //only trim if it exists, to prevent error
  const email = req.body.email && req.body.email.trim();;
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;
  const address = req.body.address && req.body.address.trim();

  if (!companyName || !email || !password || !confirmPassword || !address) {
    return res.status(400).json({message: "Body must contain: companyName, email, password, confirmPassword, address"});
  }

  if (password !== confirmPassword) {
    return res.status(401).json({ message: "Passwords do not match"});
  }

  let restaurant = new Restaurant({
    companyName, email, password, address
  });

  try {
    restaurant = await restaurant.save();
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  const token = generateToken(restaurant._id);
  return res.status(201).json({ message: "Restaurant successfully registered", token });
};

const logIn = async (req, res) => {
  const email = req.body.email && req.body.email.trim();
  const password = req.body.password;
  
  if (!email || !password) {
    return res.status(400).json({message: "Body must contain: email, password"});
  }

  let restaurant;

  try {
    restaurant = await Restaurant.findOne({email, password});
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
  res.status(201).json({ message: "Logged in successfully", token });
}

const updateDescription = async (req, res) => {
  const description = req.body.description && req.body.description.trim();
  const restaurantId = req.user_id; //req.user_id is coming directly from the tokenChecker middleware

  if (!description) {
    return res.status(400).json({message: "Body must contain: description"});
  }

  try {
    await Restaurant.findByIdAndUpdate(restaurantId, { description });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  const token = generateToken(restaurantId);
  res.status(201).json({ message: "Description successfully updated", token });
};

const RestaurantsController = {
  create,
  logIn,
  updateDescription
};

module.exports = RestaurantsController;
