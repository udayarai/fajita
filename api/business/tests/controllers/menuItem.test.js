const request = require("supertest");

const app = require("../../app");
const User = require("../../models/menuItem");

require("../mongodb_helper");

describe("/menuItems", () => {
    //deletes all menu items before each test so tests do not interfere with each other
    beforeEach(async () => {
        await MenuItem.deleteMany({});
    });

    describe("POST, when all required fields are provided", () => {
        test("the response code is 201", async () => {
            const restaurantId = mongoose.Types.ObjectId(); // generates a valid ObjectId
            const response = await request(app)
                .post("/menuItems")
                .send({
                    foodName: "Pizza",
                    restaurantId: restaurantId,
                    price: 9.99,
                    quantity: 10,
                    description: "Delicious cheese pizza",
                    category: "Main Course",
                    image: "image_url",
                    ingredients: ["cheese", "tomato sauce", "dough"]
                });
            expect(response.statusCode).toBe(201);
        });
    });
});