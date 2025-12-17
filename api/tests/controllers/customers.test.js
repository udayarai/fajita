const request = require("supertest");
const app = require("../../app");
const Customer = require("../../models/customer");

require("../mongodb_helper");

describe("/customers", () => {
  beforeEach(async () => {
    await Customer.deleteMany({});
  });

  describe("POST, when email, password and name is provided", () => {

    test("WHEN: a customer is created", async () => {
      const response = await request(app).post("/customers").send({
        email: "ikhafaga@live.com",
        password: "1234",
        firstName: "Issa",
        lastName: "Khafaga",
      });
      const customers = await Customer.find();
      const newCustomer = customers[customers.length - 1];
      expect(newCustomer.email).toEqual("ikhafaga@live.com");
      expect(newCustomer.password).toEqual("1234");
      expect(newCustomer.firstName).toEqual("Issa");
      expect(newCustomer.lastName).toEqual("Khafaga");
      expect(response.statusCode).toBe(201);
    });

    test("no duplicate email", async () => {
      await request(app).post("/customers").send({
        email: "ikhafaga@live.com",
        password: "1234",
        firstName: "Issa",
        lastName: "Khafaga",
      });

      const response = await request(app).post("/customers").send({
        email: "ikhafaga@live.com",
        password: "1234",
        firstName: "Issa",
        lastName: "Khafaga",
      });

      expect(response.body).toEqual({
        message: "Email already exists",
      });
      expect(response.statusCode).toBe(409);
    });
  });

  // GET all customers
  test("GET, when there are customers in the database", async () => {
    const customer1 = new Customer({
      email: "ikhafaga@live.com",
      password: "1234",
      firstName: "Issa",
      lastName: "Khafaga",
    });
    const customer2 = new Customer({
      email: "preis@email.com",
      password: "5678",
      firstName: "Pedro",
      lastName: "Reis",
    });

    await customer1.save();
    await customer2.save();

    const response = await request(app).get("/customers");
    expect(response.statusCode).toBe(200);
  });

  // POST missing required fields
  test("POST: missing required fields", async () => {
    const response = await request(app).post("/customers").send({
      email: "preis@email.com",
      password: "5678",
    });
    expect(response.statusCode).toBe(400);
  });
});
