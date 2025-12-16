const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../../../app");
const Order = require("../../models/order");

require("../mongodb_helper");

describe("/orders", () => {
  beforeEach(async () => {
    await Order.deleteMany({});
  });

  describe("POST, creates an order when all fields are filled", () => {
    console.log("test starting")
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId()
      const itemId = new mongoose.Types.ObjectId()

      const menuItem = {
            itemId: itemId,
            foodName: "Burger",
            restaurantId: restaurantId,
            price: 5,
            quantity: 1
        }
      const response = await request(app)
        .post("/orders")
        .send({ 
            itemsOrdered:
            [{itemId: menuItem.itemId, quantity: 1}],
            total: 5,
            restaurantId: menuItem.restaurantId,
           });
        console.log("order created, menuItem:", {menuItem})

      const order = await Order.find();
      const newOrder = order[0];
      
      console.log("new order:", newOrder)

      expect(newOrder).toEqual({ 
            itemsOrdered:
            [{itemId: menuItem.itemId, quantity: 1}],
            total: 5,
            restaurantId: menuItem.restaurantId,
         });

      expect(response.statusCode).toBe(201);
    })
  })
})