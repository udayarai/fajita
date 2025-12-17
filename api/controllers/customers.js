const Customer = require("../models/customer");

async function create(req, res) {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      throw new Error("Missing required fields");
    }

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
};

const CustomerController = {
  create: create,
  list: list,
};

module.exports = CustomerController;
