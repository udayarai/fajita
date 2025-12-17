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
    console.log("test starting");
    test("the response code is 201", async () => {
      const restaurantId = new mongoose.Types.ObjectId();
      const itemId = new mongoose.Types.ObjectId();

      // const menuItem = {
      //   itemId: itemId,
      //   foodName: "Burger",
      //   restaurantId: restaurantId,
      //   price: 5,
      //   quantity: 1,
      // }; ISSA

      const body = {
        itemsOrdered: [
          {
            itemId: itemId.toString(),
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
          itemId: item.itemId.toString(),
        })),
      };

      // must include the customerId in the expectations since controller looks for customer id and returns it in collection
      expect(stringifyNewOrder).toEqual({
        ...body,
        customerId: "6941f7da2ac531be7315ebe3",
      });

      expect(response.statusCode).toBe(201);
    });
  });
});
