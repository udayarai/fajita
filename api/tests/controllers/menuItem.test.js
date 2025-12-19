const mongoose = require("mongoose"); 
const request = require("supertest");

const app = require("../../app");
const MenuItem = require("../../models/menuItem");
const { Restaurant } = require("../../models/restaurant");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

describe("/menuItems", () => { 
    const addTestRestaurant = async () => {
        let restaurant = new Restaurant({
            email: "burgerking@gmail.com",
            password: "BurgerKing!23",
            confirmPassword: "BurgerKing!23",
            companyName: "Burger King",
            address: "PO1 3TT",
        })

        restaurant = await restaurant.save();
        return restaurant._id;
    }

    addTestRestaurant().then(id => {
        token = generateToken(id);
    });
    

    //deletes all menu items before each test so tests do not interfere with each other
    beforeEach(async () => {
        await MenuItem.deleteMany({});
    });

    describe("POST, when all required fields are provided", () => {
        test("the response code is 201", async () => {
            console.log(token);
            const response = await request(app)
                .post("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    foodName: "Pizza",
                    price: 9.99,
                    quantity: 10,
                    description: "Delicious cheese pizza",
                    category: "Main Course",
                    image: "image_url",
                    ingredients: ["cheese", "tomato sauce", "dough"]
                });

            expect(response.statusCode).toBe(201);
            
        });

        test("POST, a menu item is created", async () => {
            const response = await request(app)
                .post("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    foodName: "Pizza",
                    price: 9.99,
                    quantity: 10,
                    description: "Delicious cheese pizza",
                    category: "Main Course",
                    image: "image_url",
                    ingredients: ["cheese", "tomato sauce", "dough"]
                });

            expect(response.body.menuItem.foodName).toBe("Pizza");
            expect(response.body.menuItem.price).toBe(9.99);
            expect(response.body.menuItem.quantity).toBe(10);
            expect(response.body.menuItem.description).toBe("Delicious cheese pizza");
            expect(response.body.menuItem.category).toBe("Main Course");
            expect(response.body.menuItem.image).toBe("image_url");
            expect(response.body.menuItem.ingredients.length).toBe(3);
        })
    });

    describe("POST, when a required field is missing", () => {
        test("response code is 400", async () => {
            const response = await request(app)
                .post("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    // foodName is missing
                    price: 9.99,
                    quantity: 10,
                });
            expect(response.statusCode).toBe(400);
        });

        test("does not create a menu item", async () => {
            await request(app)
                .post("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    // foodName is missing
                    price: 9.99,
                    quantity: 10,
                });

            const menuItems = await MenuItem.find();
            expect(menuItems.length).toEqual(0);
        });
    });

    describe("GET, retrieve all menu items for a restaurant", () => {
        test("response code is 200 and returns all menu items for the restaurant", async () => {
            const restaurantId = new mongoose.Types.ObjectId();
            // Create two menu items for the same restaurant
            const menuItem1 = new MenuItem({
                foodName: "Burger",
                restaurantId: restaurantId,
                price: 5.99,
                quantity: 20,
            });
            const menuItem2 = new MenuItem({
                foodName: "Fries",
                restaurantId: restaurantId,
                price: 2.99,
                quantity: 30,
            });
            await menuItem1.save();
            await menuItem2.save();

            const response = await request(app)
                .get(`/menuItem/${restaurantId.toString()}`)
                .set("Authorization", `Bearer ${token}`)
                .send();

            expect(response.statusCode).toBe(200);
            expect(response.body.menuItems.length).toBe(2);
            expect(response.body.menuItems[0].foodName).toBe("Burger");
            expect(response.body.menuItems[1].foodName).toBe("Fries");
        })
    });

    describe("GET, when restaurantId is missing", () => {
        test("response code is 400", async () => {
            const response = await request(app)
                .get(`/menuItem/`) // No restaurantId provided
                .set("Authorization", `Bearer ${token}`)
                .send();

            expect(response.statusCode).toBe(400);
        })
    })
});