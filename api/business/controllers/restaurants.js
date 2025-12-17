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
    return res.status(400).json({message: "Body must have: companyName, email, password, confirmPassword, address"});
  }

  //I reckon labels and description can be added after sign up in some kind of account page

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
  const email = req.body.email.trim();
  const password = req.body.password;
  
  const restaurant = await Restaurant.findOne({email, password});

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

// const addMenuItem = async (req, res) => {
//   const {foodName, restaurantId, price, description, ingredients} = req.body;
//   const restaurantUserId = req.user_id; //naming is a bit confusing - this is the user signed in but ultimately the user is the whole restaurant account

//   try {
//     await Restaurant.findByIdAndUpdate(restaurantId, {
//       $push: {menu: {foodName, restaurantId, price, description, ingredients}}
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(400).json({ message: "Something went wrong" });
//   }

//   const token = generateToken(restaurantUserId);
//   return res.status(201).json({ message: "Menu Item successfully added", token })
// };

const RestaurantsController = {
  create,
  // addMenuItem,
  logIn
};

module.exports = RestaurantsController;
