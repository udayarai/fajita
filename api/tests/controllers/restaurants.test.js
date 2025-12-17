const request = require("supertest");

const app = require("../../app");
const { Restaurant } = require("../../models/restaurant");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

describe("/restaurants", () => {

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
        expect(response.body.message).toBe("Body must contain: companyName, email, password, confirmPassword, address");
      });
    });
  });

  describe("/restaurants/updateinfo", () => {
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

    describe("PATCH, when a description is provided", () => {
      test("the description is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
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

    describe("PATCH, when no body is provided", () => {
      test("receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send();

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Body must contain at least one of: companyName, description, password, labels, address");
      });
    });

    describe("PATCH, when a description is provided but empty", () => {
      test("the description is not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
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

    describe("PATCH, when an invalid field is provided", () => {
      test("the restaurant is not changed, and a status code of 400", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            test: "test"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.test).toBe(undefined);
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Body must contain at least one of: companyName, description, password, labels, address");
      });
    });

    describe("PATCH, when a companyName is provided", () => {
      test("the companyName is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            companyName: "KFC"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.companyName).toBe("KFC");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when an address is provided", () => {
      test("the address is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            address: "PO2 4KT"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.address).toBe("PO2 4KT");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when a companyName, description, and address is provided", () => {
      test("the companyName, description, and address is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            companyName: "KFC",
            description: "Suculent fried chicken, straight from Kentucky",
            address: "PO2 4KT"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.companyName).toBe("KFC");
        expect(currentRestaurant.description).toBe("Suculent fried chicken, straight from Kentucky")
        expect(currentRestaurant.address).toBe("PO2 4KT");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when a valid password is provided", () => {
      test("the password is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            password: "hello!23"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).toBe("hello!23");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when an invalid password is provided", () => {
      test("the password is not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            password: "hello123"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).not.toBe("hello123");
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Password must at least 8 characters long, with at least one number, and one special character of: @£$%^&*#!?");
      });
    });

    describe("PATCH, when an invalid password is provided, and a companyName", () => {
      test("the password and companyName are not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({ 
            companyName: "KFC",
            password: "hello123"
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).not.toBe("hello123");
        expect(currentRestaurant.companyName).not.toBe("KFC")
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Password must at least 8 characters long, with at least one number, and one special character of: @£$%^&*#!?");
      });
    });
  });
});

