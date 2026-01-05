const Customer = require("../models/customer");
const { generateToken } = require("../lib/token");

async function createToken(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  const customer = await Customer.findOne({ email: email });
  if (!customer) {
    console.log("Auth Error: Customer not found");
    res.status(401).json({ message: "Customer not found" });
  } else if (customer.password !== password) {
    res.status(401).json({ message: "Password incorrect" });
  } else {
    const token = generateToken(customer._id);
    res.status(201).json({ token: token, message: "OK" });
  }
}
const AuthenticationController = {
  createToken: createToken,
};
module.exports = AuthenticationController;
