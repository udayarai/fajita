const { generateToken } = require("../lib/token");
const Customer = require("../models/customer");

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

const CustomerController = {
  create: create,
  list: list,
};

module.exports = CustomerController;
