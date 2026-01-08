const { generateToken } = require("../lib/token");
const Customer = require("../models/customer");
const isValid = require("../utilities/isValid");
const {hasEmptyValues, isUpdatingPassword, getPostcode, getChanges} = require("./utilities/updateAccountUtils");

async function create(req, res) {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const customerSearch = await Customer.findOne({ email: email });
    if (customerSearch) {
      return res.status(409).json({ message: "Email already exists" });
    }

    let customer = new Customer({
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    });
    customer = await customer.save();
    const customerId = customer._id;
    const token = generateToken(customerId);
    return res.status(201).json({ message: "OK", token: token });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: "Something went wrong" });
  }
}

function list(req, res) {
  Customer.find({})
    .then((customers) => {
      console.log("Customers found: ", customers.length);
      res.status(200).json(customers);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Error retreiving customers" });
    });
}

const getCustomerInfo = async (req, res) => {
  const customerId = req.user_id;
  let customer;

  try {
    customer = await Customer.findById(customerId, "firstName lastName email address.postcode");
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  if (!customer) {
    //don't think it's even possible for this to occur but just incase
    return res
      .status(404)
      .json({ message: "Your customer details could not be found" });
  }

  const token = generateToken(customerId);
  return res.status(200).json({ customer, token });
};

const updateCustomerInfo = async (req, res) => {
  const updates = req.body;
  const userId = req.user_id;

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

  const changes = await getChanges(updates, userId, Customer);

  if (!changes) { //user has pressed submit but not changed anything, or changed something but then changed it back
    const token = generateToken(userId);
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
    await Customer.findByIdAndUpdate(userId, changes);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }

  const token = generateToken(userId);
  return res
    .status(201)
    .json({ message: "Account successfully updated", token });
};

const getFavouriteRestaurants = async (req, res) => {
  const userId = req.user_id;

  try {
    const favouriteRestaurants = await Customer.findById(userId, "favourites");
    if (!favouriteRestaurants) {
      return res.status(201).json({ favouriteRestaurants: [] });
    }
    const favourites = favouriteRestaurants.favourites;
    return res.status(201).json({ favouriteRestaurants: favourites });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }
};

const toggleFavouriteRestaurant = async (req, res) => {
  const userId = req.user_id;
  const restaurantId = req.body.restaurantId;
  const favourite = req.body.favourite;



  try {
    if (favourite) {
      const customer = await Customer.findByIdAndUpdate(userId, {
        $addToSet: {favourites: restaurantId}
      });

      if (!customer) {
        return res.status(200).json({ message: "User not signed in" });
      }

      return res.status(201).json({ message: "Restaurant added to favourites" });
    } else {
      const customer = await Customer.findByIdAndUpdate(userId, {
        $pull: {favourites: restaurantId}
      });

      if (!customer) {
        return res.status(200).json({ message: "User not signed in" });
      }
      
      return res.status(201).json({ message: "Restaurant removed from favourites" });
    }
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Something went wrong" });
  }
};

const CustomerController = {
  getCustomerInfo,
  create,
  list,
  updateCustomerInfo,
  getFavouriteRestaurants,
  toggleFavouriteRestaurant
};

module.exports = CustomerController;
