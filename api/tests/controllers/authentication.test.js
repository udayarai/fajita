const app = require("../../app");
const supertest = require("supertest");
const Customer = require("../../models/customer");
require("../mongodb_helper");

describe("/tokens", () => {
  beforeAll(async () => {
    const customer = new Customer({
      firstName: "Will",
      lastName: "Ellis",
      email: "auth-test@test.com",
      password: "Password!23",
    });

    await customer.save();
  });

  afterAll(async () => {
    await Customer.deleteMany({});
  });

  test("returns a token when credentials are valid", async () => {
    const testApp = supertest(app);
    const response = await testApp
      .post("/tokens")
      .send({       
        firstName: "Will",
        lastName: "Ellis",
        email: "auth-test@test.com",
        password: "Password!23"
      });

    expect(response.status).toEqual(201);
    expect(response.body.token).not.toEqual(undefined);
    expect(response.body.message).toEqual("OK");
  });

  test("doesn't return a token when the user doesn't exist", async () => {
    const testApp = supertest(app);
    const response = await testApp
      .post("/tokens")
      .send({
        firstName: "Not Will",
        lastName: "Ellis",
        email: "somethingelse@test.com",
        password: "Password!23",
      });

    expect(response.status).toEqual(401);
    expect(response.body.token).toEqual(undefined);
    expect(response.body.message).toEqual("Invalid email or password");
  });

  test("doesn't return a token when the wrong password is given", async () => {
    let testApp = supertest(app);
    const response = await testApp
      .post("/tokens")
      .send({      
        firstName: "Will",
        lastName: "Ellis",
        email: "auth-test@test.com",
        password: "PasswordNot"
      });

    expect(response.status).toEqual(401);
    expect(response.body.token).toEqual(undefined);
    expect(response.body.message).toEqual("Invalid email or password");
  });
});