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
        firstName: "Issa",
        lastName: "Khafaga",
        email: "ikhafaga@live.com",
        password: "Password1@",
        confirmPassword: "Password1@",
      });
      const customers = await Customer.find();
      const newCustomer = customers[customers.length - 1];
      expect(newCustomer.firstName).toEqual("Issa");
      expect(newCustomer.lastName).toEqual("Khafaga");
      expect(newCustomer.email).toEqual("ikhafaga@live.com");
      expect(newCustomer.password).not.toEqual("Password1@");
      expect(response.statusCode).toBe(201);
    });

    test("no duplicate email", async () => {
      await request(app).post("/customers").send({
        firstName: "Issa",
        lastName: "Khafaga",
        email: "ikhafaga@live.com",
        password: "Password1@",
        confirmPassword: "Password1@",
      });

      const response = await request(app).post("/customers").send({
        firstName: "Issa",
        lastName: "Khafaga",
        email: "ikhafaga@live.com",
        password: "Password1@",
        confirmPassword: "Password1@",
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
      firstName: "Issa",
      lastName: "Khafaga",
      email: "ikhafaga@live.com",
      password: "Password1@",
      confirmPassword: "Password1@",
    });
    const customer2 = new Customer({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis@email.com",
      password: "Password2@",
      confirmPassword: "Password2@",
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
      password: "Passsword1@",
    });
    expect(response.statusCode).toBe(400);
  });

  // POST invalid email format
  test("POST, when email format is invalid", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis-email.com",
      password: "Passsword1@",
      confirmPassword: "Passsword1@",
    });
    expect(response.statusCode).toBe(400)
  });

  // POST invalid password (must have one uppercase, one lowercase, one number and one special character)
  test("POST, when password format is invalid", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis0@email.com",
      password: "test",
      confirmPassword: "test",
    });
    expect(response.statusCode).toBe(400);
  });

  test("POST, when password is missing uppercase latter", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis1@email.com",
      password: "password1@",
      confirmPassword: "password1@",
    });
    expect(response.statusCode).toBe(400);
  });

  test("POST, when password is missing a number", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis2@email.com",
      password: "Password@",
      confirmPassword: "Password@",
    });
    expect(response.statusCode).toBe(400);
  });

  test("POST, when password is missing a special character", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis3@email.com",
      password: "Password1",
      confirmPassword: "Password1",
    });
    expect(response.statusCode).toBe(400);
  });

  test("POST, when password is 7 characters or less", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis4@email.com",
      password: "Pass1@",
      confirmPassword: "Pass1@",
    })
    expect(response.statusCode).toBe(400);
  })

  test("POST, when password has no lowercase letter", async () => {
    const response = await request(app).post("/customers").send({
      firstName: "Pedro",
      lastName: "Reis",
      email: "preis4@email.com",
      password: "PASS1@",
      confirmPassword: "PASS1@",
    })
    expect(response.statusCode).toBe(400);
  })
});
