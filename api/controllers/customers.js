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

const CustomerController = {
  create: create,
};

module.exports = CustomerController;