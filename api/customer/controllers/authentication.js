
const { generateToken } = require("../lib/token");

async function createToken(req, res) {


  const Customer = await Customer.findOne({ email: req.body.email });
  if (!Customer) {
    console.log("Auth Error: Customer not found");
    res.status(401).json({ message: "Customer not found" });
  } else if (Customer.password !== req.body.password) {
    res.status(401).json({ message: "Password incorrect" });
  } else {
    const token = generateToken(Customer.id);
    res.status(201).json({ token: token, message: "OK" });
  }
}

const AuthenticationController = {
  createToken: createToken,
};

module.exports = AuthenticationController;
