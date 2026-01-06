const request = require("supertest");
const app = require("../../app");
const { Restaurant } = require("../../models/restaurant");
const Customer = require("../../models/customer");
const { generateToken } = require("../../lib/token");
const menuItem = require("../../models/menuItem");
const Order = require("../../models/order");
const mongoose = require("mongoose");

require("../mongodb_helper");

describe("/restaurants", () => {
  describe("/restaurants/new", () => {
    beforeEach(async () => {
      await Restaurant.deleteMany({});
    });

    describe("POST, when all valid data is provided", () => {
      test("a restaurant is created with a 201 response code", async () => {
        const response = await request(app).post("/restaurants/new").send({
          email: "burgerking@gmail.com",
          password: "BurgerKing!23",
          confirmPassword: "BurgerKing!23",
          companyName: "Burger King",
          postcode: "PO1 3TT",
        });

        const restaurants = await Restaurant.find();
        const newRestaurant = restaurants[0];
        expect(newRestaurant.email).toEqual("burgerking@gmail.com");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("POST, when passwords do not match", () => {
      test("restaurant is not created and response code is 400", async () => {
        const response = await request(app).post("/restaurants/new").send({
          email: "burgerking@gmail.com",
          password: "BurgerKing!23",
          confirmPassword: "McDonalds!23",
          companyName: "Burger King",
          postcode: "PO1 3TT",
        });

        const restaurants = await Restaurant.find();
        expect(restaurants.length).toBe(0);
        expect(response.statusCode).toBe(401);
      });
    });

    describe("POST, when password is not valid", () => {
      test("restaurant is not created and response code is 400", async () => {
        const response = await request(app).post("/restaurants/new").send({
          email: "burgerking@gmail.com",
          password: "hello",
          confirmPassword: "hello",
          companyName: "Burger King",
          postcode: "PO1 3TT",
        });

        const restaurants = await Restaurant.find();
        expect(restaurants.length).toBe(0);
        expect(response.body.message).toBe(
          "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+"
        );
        expect(response.statusCode).toBe(401);
      });
    });

    describe("POST, when one field is not provided", () => {
      test("restaurant is not created and response code is 400", async () => {
        const response = await request(app).post("/restaurants/new").send({
          email: "burgerking@gmail.com",
          password: "BurgerKing!23",
          confirmPassword: "BurgerKing!23",
          postcode: "PO1 3TT",
        });

        const restaurants = await Restaurant.find();
        expect(restaurants.length).toBe(0); //therefore a restaurant was not created
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
          "Body must contain: companyName, email, password, confirmPassword, postcode"
        );
      });
    });

    describe("POST, when email already exists", () => {
      test("restaurant is not created and response code is 400", async () => {
        let restaurant = new Restaurant({
          companyName: "Burger King",
          email: "burgerking@gmail.com",
          password: "BurgerKing!23",
          address: { postcode: "W1A1AA" },
          location: { type: "Point", coordinates: [-0.1432, 51.5186] },
        });

        await restaurant.save();

        const response = await request(app).post("/restaurants/new").send({
          companyName: "Burger King 2",
          email: "burgerking@gmail.com",
          password: "BurgerKing!234",
          confirmPassword: "BurgerKing!234",
          postcode: "PO1 3TT",
        });

        const restaurants = await Restaurant.find();
        expect(restaurants.length).toBe(1); //therefore a restaurant was not created
        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("Email is already taken");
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
        address: { postcode: "PO1 3TT" },
        location: { type: "Point", coordinates: [-1.10795, 50.79621] },
        description: "Tasty burgers",
        labels: ["Chicken", "Fries"],
      });

      restaurant = await restaurant.save();
      token = generateToken(restaurant._id);
    });

    describe("PATCH, when several details are changed", () => {
      test("the description is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            companyName: "Burger King",
            email: "burgerking@gmail.com",
            postcode: "TN4 8XY",
            description: "Flame grilled burgers to die for",
            labels: "Burgers,Chicken,Fries",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.description).toBe(
          "Flame grilled burgers to die for"
        );
        expect(currentRestaurant.address.postcode).toBe("TN4 8XY");
        expect(currentRestaurant.labels).toEqual([
          "Burgers",
          "Chicken",
          "Fries",
        ]);
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when no body is provided", () => {
      test("receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send();

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("No changes made");
      });
    });

    describe("PATCH, when a description is provided but empty", () => {
      test("the description is not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            description: "",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.description).toBe("Tasty burgers"); //old value
        expect(response.statusCode).toBe(400);
      });
    });

    describe("PATCH, when a companyName is provided", () => {
      test("the companyName is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            companyName: "KFC",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.companyName).toBe("KFC");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when a valid postcode is provided", () => {
      test("the postcode is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            postcode: "PO1 1EX",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.address.postcode).toBe("PO1 1EX");
        console.log(response.body);
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when an invalid postcode is provided", () => {
      test("the postcode is not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            postcode: "ohyuwrghyu",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.address.postcode).not.toBe("ohyuwrghyu");
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Must be a valid postcode");
      });
    });

    describe("PATCH, when a companyName, description, and postcode is provided", () => {
      test("the companyName, description, and postcode is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            companyName: "KFC",
            description: "Suculent fried chicken, straight from Kentucky",
            postcode: "PO1 3TT",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.companyName).toBe("KFC");
        expect(currentRestaurant.description).toBe(
          "Suculent fried chicken, straight from Kentucky"
        );
        expect(currentRestaurant.address.postcode).toBe("PO1 3TT");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when a valid password is provided", () => {
      test("the password is updated, and receives a 201 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            password: "Hello!23",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).toBe("Hello!23");
        expect(response.statusCode).toBe(201);
      });
    });

    describe("PATCH, when an invalid password is provided", () => {
      test("the password is not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            password: "hello123",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).not.toBe("hello123");
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
          "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+"
        );
      });
    });

    describe("PATCH, when an invalid password is provided, and a companyName", () => {
      test("the password and companyName are not updated, and receives a 400 code", async () => {
        const response = await request(app)
          .patch("/restaurants/updateinfo")
          .set("Authorization", `Bearer ${token}`)
          .send({
            companyName: "KFC",
            password: "hello123",
          });

        const restaurants = await Restaurant.find();
        const currentRestaurant = restaurants[0];
        expect(currentRestaurant.password).not.toBe("hello123");
        expect(currentRestaurant.companyName).not.toBe("KFC");
        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
          "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+"
        );
      });
    });
  });

  describe("/restaurants/menuitems", () => {
    let token;
    let restaurantId;

    beforeEach(async () => {
      await Restaurant.deleteMany({});
      await menuItem.deleteMany({});

      let restaurant = new Restaurant({
        companyName: "Burger King",
        email: "burgerking@gmail.com",
        password: "BurgerKing!23",
        address: { postcode: "PO1 3TT" },
        location: { type: "Point", coordinates: [-1.10795, 50.79621] },
      });

      restaurant = await restaurant.save();
      restaurantId = restaurant._id;
      token = generateToken(restaurantId);
    });

    describe("GET, when there are some menu items", () => {
      test("the menu items are received, and receives a 200 code", async () => {
        //seeding database with a couple of menu items
        const item1 = new menuItem({
          foodName: "Bacon Double Cheese XL",
          restaurantId,
          price: 10.99,
        });

        await item1.save();

        const item2 = new menuItem({
          foodName: "Chicken Burger",
          restaurantId,
          price: 8.99,
        });

        await item2.save();

        const response = await request(app)
          .get("/restaurants/menuitems")
          .set("Authorization", `Bearer ${token}`)
          .send();

        const menuItems = response.body.menuItems;
        expect(menuItems[0].foodName).toBe("Bacon Double Cheese XL");
        expect(menuItems[0].price).toBe(10.99);
        expect(menuItems[0].restaurantId).toBe(String(restaurantId));
        expect(menuItems[1].foodName).toBe("Chicken Burger");
        expect(menuItems[1].price).toBe(8.99);
        expect(menuItems[1].restaurantId).toBe(String(restaurantId));
        expect(response.statusCode).toBe(200);
      });
    });

    describe("GET, when there are no menu items", () => {
      test("receives a response of 404", async () => {
        const response = await request(app)
          .get("/restaurants/menuitems")
          .set("Authorization", `Bearer ${token}`)
          .send();

        expect(response.body.message).toBe("No menu items found");
        expect(response.statusCode).toBe(404);
      });
    });
  });

  describe("/restaurants/orderhistory", () => {
    let token;
    let restaurantId;

    beforeEach(async () => {
      await Restaurant.deleteMany({});
      await Order.deleteMany({});

      let restaurant = new Restaurant({
        companyName: "Burger King",
        email: "burgerking@gmail.com",
        password: "BurgerKing!23",
        address: { postcode: "PO1 3TT" },
        location: { type: "Point", coordinates: [-1.10795, 50.79621] },
      });

      restaurant = await restaurant.save();
      restaurantId = restaurant._id;
      token = generateToken(restaurantId);
    });

    describe("GET, when there is an order history", () => {
      test("the order history is received, and receives a 200 code", async () => {
        let item1 = new menuItem({
          foodName: "Bacon Double Cheese XL",
          restaurantId,
          price: 10.99,
        });

        item1 = await item1.save();

        let item2 = new menuItem({
          foodName: "Chicken Burger",
          restaurantId,
          price: 8.99,
        });

        item2 = await item2.save();

        const customerId = new mongoose.Types.ObjectId();

        const order = new Order({
          itemsOrdered: [
            {
              item: item1._id,
              quantity: 2,
              foodName: "Bacon Double Cheese XL",
              price: 10.99,
            },
            {
              item: item2._id,
              quantity: 1,
              foodName: "Chicken Burger",
              price: 8.99,
            },
          ],
          total: 30.97,
          restaurantId,
          customerId,
        });

        await order.save();

        const response = await request(app)
          .get("/restaurants/orderhistory")
          .set("Authorization", `Bearer ${token}`)
          .send();

        const orderHistory = response.body.orders;

        expect(orderHistory[0].itemsOrdered[0].foodName).toBe(
          "Bacon Double Cheese XL"
        );
        expect(orderHistory[0].itemsOrdered[1].foodName).toBe("Chicken Burger");
        expect(orderHistory[0].itemsOrdered[0].item).toBe(String(item1._id));
        expect(orderHistory[0].itemsOrdered[1].item).toBe(String(item2._id));
        expect(orderHistory[0].total).toBe(30.97);
        expect(orderHistory[0].restaurantId).toBe(String(restaurantId));
        expect(orderHistory[0].customerId).toBe(String(customerId));
        expect(response.statusCode).toBe(200);
      });
    });

    describe("GET, when there are no menu items", () => {
      test("receives a response of 404", async () => {
        const response = await request(app)
          .get("/restaurants/menuitems")
          .set("Authorization", `Bearer ${token}`)
          .send();

        expect(response.body.message).toBe("No menu items found");
        expect(response.statusCode).toBe(404);
      });
    });
  });

  describe("/restaurants/info", () => {
    let token;
    let restaurantId;

    beforeEach(async () => {
      await Restaurant.deleteMany({});

      let restaurant = new Restaurant({
        companyName: "Burger King",
        email: "burgerking@gmail.com",
        password: "BurgerKing!23",
        address: { postcode: "PO1 3TT" },
        location: { type: "Point", coordinates: [-1.10795, 50.79621] },
      });

      restaurant = await restaurant.save();
      restaurantId = restaurant._id;
      token = generateToken(restaurantId);
    });

    describe("GET, when restaurant exists", () => {
      test("the restaurant info is receieved, and receives a 200 code", async () => {
        const response = await request(app)
          .get("/restaurants/info")
          .set("Authorization", `Bearer ${token}`)
          .send();

        const restaurantInfo = response.body.restaurant;

        expect(restaurantInfo).toEqual({
          _id: String(restaurantId),
          companyName: "Burger King",
          email: "burgerking@gmail.com",
          address: { postcode: "PO1 3TT" },
          location: { type: "Point", coordinates: [-1.10795, 50.79621] },
          rating: null,
          labels: [],
          image: "https://static01.nyt.com/images/2025/07/25/multimedia/kla-diner-style-burger-fkmj/kla-diner-style-burger-fkmj-jumbo.jpg"
        });
      });
    });
  });
});

describe("GET Restaurants", () => {
  beforeEach(async () => {
    await Customer.deleteMany({});
    await Restaurant.deleteMany({});
  });

  test("returns all restaurants", async () => {
    await Customer.create({
      firstName: "Test",
      lastName: "User",
      email: "test@example.com",
      password: "1234",
    });

    await Restaurant.insertMany([
      {
        companyName: "BurgerHouse",
        email: "burger@burger.com",
        password: "BurgerHouse123!",
        address: { postcode: "W1A1AA" },
        location: { type: "Point", coordinates: [-0.1432, 51.5186] },
      },
      {
        companyName: "PizzaHouse",
        email: "pizza@pizza.com",
        password: "PizzaHouse!",
        address: { postcode: "W26BD" },
        location: { type: "Point", coordinates: [-0.1867, 51.5154] },
      },
    ]);

    const response = await request(app).get("/restaurants");

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("restaurants");
    expect(Array.isArray(response.body.restaurants)).toBe(true);
    expect(response.body.restaurants.length).toBe(2);
  });
});
