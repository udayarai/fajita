const Customer = require("../models/customer");

function create(req, res) {
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const email = req.body.email;
  const password = req.body.password;

  const customer = new Customer({ firstName, lastName, email, password });
  customer
    .save()
    .then((customer) => {
      console.log("Customer created, id: ", customer._id.toString());
      res.status(201).json({ message: "OK" });
    })
    .catch((err) => {
      console.error(err);
      res.status(400).json({ message: "Something went wrong" });
    });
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