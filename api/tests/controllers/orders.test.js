const request = require("supertest");
const mongoose = require("mongoose");
const Order = require("../../models/order");

require("../../tests/mongodb_helper");

// add mock test for token id then import app(ORDER MATTERS HERE)
jest.mock("../../middleware/tokenChecker", () => {
  return (req, _res, next) => {
    req.user_id = "6941f7da2ac531be7315ebe3";
    next();
  };
});
const app = require("../../app");

describe("/orders", () => {
  beforeEach(async () => {
    await Order.deleteMany({});
  });

  describe("POST, creates an order when all fields are filled", () => {
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId();
      const itemId = new mongoose.Types.ObjectId();

      // const menuItem = {
      //   item: itemId,
      //   foodName: "Burger",
      //   restaurantId: restaurantId,
      //   price: 5,
      // }; ISSA

      const body = {
        itemsOrdered: [
          {
            item: itemId.toString(),
            foodName: "Burger",
            price: 5,
            quantity: 1,
          },
        ],
        total: 5,
        restaurantId: restaurantId.toString(),
      };

      const response = await request(app).post("/orders").send(body);

      // remove _id, createdAt, itemsOrdered._id & -_v from results as this conflicts with body

      const order = await Order.find()
        .select("-_id -createdAt -itemsOrdered._id -__v")
        .lean();
      const newOrder = order[0];

      // convert to string as object id causes conflicts and returns object
      const stringifyNewOrder = {
        ...newOrder,
        customerId: newOrder.customerId.toString(),
        restaurantId: newOrder.restaurantId.toString(),
        itemsOrdered: newOrder.itemsOrdered.map((item) => ({
          ...item,
          item: item.item.toString(),
        })),
      };

      // must include the customerId in the expectations since controller looks for customer id and returns it in collection
      expect(stringifyNewOrder).toEqual({
        ...body,
        paymentStatus: "pending",
        customerId: "6941f7da2ac531be7315ebe3",
      });

      expect(response.statusCode).toBe(201);
    });
  });

  describe("GET, gets all orders of a customer", () => {
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId();
      const itemId = new mongoose.Types.ObjectId();

      await Order.create({
      customerId: "6941f7da2ac531be7315ebe3",
      restaurantId,
      itemsOrdered: [{ item:itemId, quantity: 1, foodName: "burger", price: 5 }],
      total: 5,
      createdAt: new Date("2025-01-01"),
      });

      const response = await request(app)
        .get("/orders")
        .send();

      const data = response.body

      expect(response.status).toBe(200);
      expect(response.body).toEqual([{
          orderId: expect.any(String),
          itemsOrdered: [{
            item: itemId.toString(),
            foodName: "burger",
            price: 5,
            quantity: 1}],
          total: 5,
          restaurantId: restaurantId.toString(), 
          customerId: "6941f7da2ac531be7315ebe3",
          createdAt: "2025-01-01"
        }]);
    });
  });

  // describe("GET, gets all orders ever existed", () => {
  //   test("the response code is 201", async () => {
  //     const restaurantId = new mongoose.Types.ObjectId();
  //     const itemId = new mongoose.Types.ObjectId();

  //     await Order.create({
  //     customerId: "6941f7da2ac531be7315ebe3",
  //     restaurantId,
  //     itemsOrdered: [{ item:itemId, quantity: 1, foodName: "burger", price: 5 }],
  //     total: 5,
  //     createdAt: new Date("2025-01-01"),
  //     });

  //     await Order.create({
  //     customerId: "6941f7da2ac531be7315ebe3",
  //     restaurantId,
  //     itemsOrdered: [{ item:itemId, quantity: 2, foodName: "chicken burger", price: 5 }],
  //     total: 8,
  //     createdAt: new Date("2025-01-02"),
  //     });

  //     const response = await request(app)
  //       .get("/orders/all")
  //       .send();

  //     const data = response.body

  //     expect(response.status).toBe(200);
  //     expect(response.body).toEqual([{
  //         orderId: expect.any(String),
  //         itemsOrdered: [{
  //           item: itemId.toString(),
  //.          foodName: "chicken burger",
  //           price: 5
  //           quantity: 1}],
  //         total: 5,
  //         restaurantId: restaurantId.toString(), 
  //         customerId: "6941f7da2ac531be7315ebe3",
  //         createdAt: "2025-01-01"
  //       }, 
  //       {
  //         orderId: expect.any(String),
  //           itemsOrdered: [{
  //             item: itemId.toString(),
  //             foodName: "chicken burger",
  //             price: 5,
  //             quantity: 2}],
  //           total: 8,
  //           restaurantId: restaurantId.toString(), 
  //           customerId: "6941f7da2ac531be7315ebe3",
  //           createdAt: "2025-01-02"
  //       }]);
  //   });
  // });

  describe("GET, gets the details of one specific order", () => {
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId();
      const itemId = new mongoose.Types.ObjectId();

      await Order.create({
      customerId: "6941f7da2ac531be7315ebe3",
      restaurantId,
      itemsOrdered: [{ item:itemId, quantity: 1, foodName: "burger", price: 5 }],
      total: 5,
      createdAt: new Date("2025-01-01"),
      });

      orderToFind = await Order.create({
      customerId: "6941f7da2ac531be7315ebe3",
      restaurantId,
      itemsOrdered: [{ item:itemId, quantity: 2, foodName: "chicken burger", price: 5 }],
      total: 8,
      createdAt: new Date("2025-01-02"),
      });

      const response = await request(app)
        .get(`/orders/${orderToFind._id.toString()}`)
        .send();

      const data = response.body

      expect(response.status).toBe(200);
      expect(response.body).toEqual(
        {orderId: expect.any(String),
          itemsOrdered: [{
            item: itemId.toString(),
            foodName: "chicken burger",
            price: 5,
            quantity: 2}],
          total: 8,
          restaurantId: restaurantId.toString(), 
          customerId: "6941f7da2ac531be7315ebe3",
          createdAt: "2025-01-02"
        });
    });
  });

    describe("DELETE, finds by ID and deletes an order", () => {
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId();
      const itemId = new mongoose.Types.ObjectId();

      await Order.create({
      customerId: "6941f7da2ac531be7315ebe3",
      restaurantId,
      itemsOrdered: [{ item:itemId, quantity: 1, foodName: "burger", price: 5 }],
      total: 5,
      createdAt: new Date("2025-01-01"),
      });

      secondOrder = await Order.create({
      customerId: "6941f7da2ac531be7315ebe3",
      restaurantId,
      itemsOrdered: [{ item:itemId, quantity: 2, foodName: "chicken burger", price: 5 }],
      total: 8,
      createdAt: new Date("2025-01-02"),
      });

      const response = await request(app)
        .delete(`/orders/${secondOrder._id.toString()}`)
        .send();

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Order deleted successfully");
    });
  });
});
