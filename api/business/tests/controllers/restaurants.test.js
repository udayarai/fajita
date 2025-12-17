const request = require("supertest");

const app = require("../../../app");
const Restaurant = require("../../models/restaurant");

require("../mongodb_helper");

describe("/restaurants/new", () => {
  beforeEach(async () => {
    await Restaurant.deleteMany({});
  });

  describe("POST, when all valid data is provided", () => {
    test("a restaurant is created with a 201 response code", async () => {
      const response = await request(app)
        .post("/restaurants/new")
        .send({ 
          email: "burgerking@gmail.com", 
          password: "BurgerKing!23", 
          confirmPassword: "BurgerKing!23",
          companyName: "Burger King",
          address: "PO1 3TT"});

      const restaurants = await Restaurant.find();
      const newRestaurant = restaurants[0];
      expect(newRestaurant.email).toEqual("burgerking@gmail.com");
      expect(response.statusCode).toBe(201);
    });
  });

  describe("POST, when passwords do not match", () => {
    test("restaurant is not created and response code is 400", async () => {
      const response = await request(app)
        .post("/restaurants/new")
        .send({ 
          email: "burgerking@gmail.com", 
          password: "BurgerKing!23", 
          confirmPassword: "McDonalds!23",
          companyName: "Burger King",
          address: "PO1 3TT"});

      const restaurants = await Restaurant.find();
      expect(restaurants.length).toBe(0);
      expect(response.statusCode).toBe(401);
    });
  });

  describe("POST, when one field is not provided", () => {
    test("restaurant is not created and response code is 400", async () => {
      const response = await request(app)
        .post("/restaurants/new")
        .send({ 
          email: "burgerking@gmail.com", 
          password: "BurgerKing!23", 
          confirmPassword: "BurgerKing!23",
          address: "PO1 3TT"});

      const restaurants = await Restaurant.find();
      expect(restaurants.length).toBe(0); //therefore a restaurant was not created
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe("Body must have: companyName, email, password, confirmPassword, address");
    });
  });
});
