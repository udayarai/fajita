const request = require("supertest");

const app = require("../../app");
const Restaurant = require("../../models/restaurant");
const { generateToken } = require("../../lib/token");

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

describe("/restaurants/description", () => {
  let token;

  beforeEach(async () => {
    await Restaurant.deleteMany({});

    let restaurant = new Restaurant({
      companyName: "Burger King",
      email: "burgerking@gmail.com",
      password: "BurgerKing!23",
      address: "PO1 3TT"
    });

    restaurant = await restaurant.save();
    token = generateToken(restaurant._id);
  });

  describe("POST, when a description is provided", () => {
    test("the description is updated, and receives a 201 code", async () => {
      const response = await request(app)
        .patch("/restaurants/description")
        .set("Authorization", `Bearer ${token}`)
        .send({ 
          description: "Flame grilled burgers to die for"
        });

      const restaurants = await Restaurant.find();
      const currentRestaurant = restaurants[0];
      expect(currentRestaurant.description).toBe("Flame grilled burgers to die for");
      expect(response.statusCode).toBe(201);
    });
  });

  describe("POST, when no description is provided", () => {
    test("the description is not updated, and receives a 400 code", async () => {
      const response = await request(app)
        .patch("/restaurants/description")
        .set("Authorization", `Bearer ${token}`)
        .send();

      const restaurants = await Restaurant.find();
      const currentRestaurant = restaurants[0];
      expect(currentRestaurant.description).toBe(undefined);
      expect(response.statusCode).toBe(400);
    });
  });

  describe("POST, when a description is provided but empty", () => {
    test("the description is not updated, and receives a 400 code", async () => {
      const response = await request(app)
        .patch("/restaurants/description")
        .set("Authorization", `Bearer ${token}`)
        .send({
          description: ""
        });

      const restaurants = await Restaurant.find();
      const currentRestaurant = restaurants[0];
      expect(currentRestaurant.description).toBe(undefined);
      expect(response.statusCode).toBe(400);
    });
  });
});
