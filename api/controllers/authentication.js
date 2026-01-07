const Customer = require("../models/customer");
const { generateToken } = require("../lib/token");

async function createToken(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  try {
    const customer = await Customer.findOne({ email: email });
    if (!customer) {
      console.log("Auth Error: Customer not found");
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // this uses the comparePassword method to check the password
    const isMatch = await customer.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    //if password matches, it generates a token
    const token = generateToken(customer._id);
    res.status(201).json({ token: token, message: "OK" });
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

const AuthenticationController = {
  createToken: createToken,
};

module.exports = AuthenticationController;
