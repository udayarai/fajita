const Customer = require("../models/customer");

async function create(req, res) {
  try {
    const { firstName, lastName, email, password } = req.body;

    const customerSearch = await Customer.findOne({ email: email });

    if (customerSearch) throw new Error("Email already exists");

    const customer = new Customer({ firstName, lastName, email, password });

    await customer.save();

    return res.status(201).json({ message: "OK" });
  } catch (err) {
    if (err.message === "Email already exists") {
      return res.status(409).json({ message: err.message });
    }

    console.log(err);
    return res.status(400).json({ message: "Something went wrong" });
  }
}

const CustomerController = {
  create: create,
};

module.exports = CustomerController;
