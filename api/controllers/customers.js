const { generateToken } = require("../lib/token");
const Customer = require("../models/customer");
const isValid = require("../utilities/isValid");
// const { validFields } = require("../models/restaurant");

async function create(req, res) {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    if (!firstName || !lastName || !email || !password || !confirmPassword ) {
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
      // address,
    });
    customer = await customer.save();
    const customerId = customer._id;
    const token = generateToken(customerId);
    return res.status(201).json({ message: "OK", token:token });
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

// function getCustomerInfo(req, res) {
//   const customerId = req.userId;
//     let customer 
//     customer = Customer.findById(customerId)
//     .then((customer) => {
//       if (!customer) {
//         return res.status(404).json({ message: "Customer not found" });
//       }
//       const { firstName, lastName, email, password, address } = customer;
//       res.status(200).json({ firstName, lastName, email, password, address });
//     })
//     .catch((err) => {
//       console.error(err);
//       res.status(500).json({ message: "Error retreiving customer" });
//     });
//   }

const getCustomerInfo = async (req, res) => {
  const customerId = req.user_id;
  let customer;

  try {
    customer = await Customer.findById(customerId);
  } catch (err) {
    console.error(err);
    return res.status(400).json({message: "Something went wrong"});
  }
  
  if (!customer) { //don't think it's even possible for this to occur but just incase
    return res.status(404).json({message: "Your customer details could not be found"});
  }

  const token = generateToken(customerId);
  return res.status(200).json({customer, token});
};

//checking if they've tried to update a field that doesn't exist
const hasValidFields = (updates) =>
  Object.keys(updates).length > 0 
  // Object.keys(updates).every((item) => validFields.includes(item));

//checking if they've tried to send an empty string
const hasEmptyValues = (updates) =>
  Object.values(updates).some((update) => update.trim() === "");

//checking if they want to update their password
const isUpdatingPassword = (updates) =>
  Object.keys(updates).includes("password");

const updateCustomerInfo = async (req, res) => {
  const updates = req.body;
  const userId = req.user_id;

  if (
    !hasValidFields(updates) || hasEmptyValues(updates) || !updates
  ) {
    return res.status(400).json({
      message: "Body must contain at least one of: firstName, lastName, email, phone, password, address or bank details."
    });
  }

  if (isUpdatingPassword(updates) && !isValid(updates.password)) {
    return res.status(400).json({
      message: "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+"
    });
  }

  try {
    await Customer.findByIdAndUpdate(userId, updates);
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      message: "something went wrong"
    });
  }

  const token = generateToken(userId);
  return res.status(201).json({
    message: "Details successfully updated", token
  })
};

const CustomerController = {
  getCustomerInfo,
  create,
  list,
  updateCustomerInfo,
};

module.exports = CustomerController;

