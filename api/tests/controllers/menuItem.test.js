const mongoose = require("mongoose"); 
const request = require("supertest");

const app = require("../../app");
const MenuItem = require("../../models/menuItem");
const { Restaurant } = require("../../models/restaurant");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

describe("/menuItem", () => { 
    let token;
    let restaurantId;
    beforeAll(async () => {
        let restaurant = new Restaurant({
            email: "burgerking@gmail.com",
            password: "BurgerKing!23",
            confirmPassword: "BurgerKing!23",
            companyName: "Burger King",
            address: "PO1 3TT",
        })

        restaurant = await restaurant.save();
        restaurantId = restaurant._id;
        token = generateToken(restaurantId);
    });

    //deletes all menu items before each test so tests do not interfere with each other
    beforeEach(async () => {
        await MenuItem.deleteMany({});
    });

    describe("POST, when all required fields are provided", () => {
        test("the response code is 201", async () => {
            const response = await request(app)
                .post("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    foodName: "Pizza",
                    price: 9.99,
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
                    description: "Delicious cheese pizza",
                    category: "Main Course",
                    image: "image_url",
                    ingredients: ["cheese", "tomato sauce", "dough"]
                });

            expect(response.body.menuItem.foodName).toBe("Pizza");
            expect(response.body.menuItem.price).toBe(9.99);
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
            });
            const menuItem2 = new MenuItem({
                foodName: "Fries",
                restaurantId: restaurantId,
                price: 2.99,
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

    describe("POST, when updating foodName, price, and description", () => {
        test("the response code is 200", async () => {
            let menuItem = new MenuItem({
                foodName: "Large Pizza with Chicken",
                restaurantId,
                price: 12,
                description: "A large cheesy pizza with Chicken"
            })

            menuItem = await menuItem.save();

            const response = await request(app)
                .post("/menuItem/edit")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    updates: {
                        foodName: "Medium Pizza with Bacon",
                        price: 11,
                        description: "A medium cheesy pizza with Bacon"
                    }, 
                    menuItemId: (menuItem._id)
                });

            expect(response.statusCode).toBe(200);
            
        });

        test("the menu item is updated", async () => {
            let menuItem = new MenuItem({
                foodName: "Large Pizza with Chicken",
                restaurantId,
                price: 12,
                description: "A large cheesy pizza with Chicken"
            })

            menuItem = await menuItem.save();

            const response = await request(app)
                .post("/menuItem/edit")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    updates: {
                        foodName: "Medium Pizza with Bacon",
                        price: 11,
                        description: "A medium cheesy pizza with Bacon"
                    }, 
                    menuItemId: String(menuItem._id)
                });

            expect(response.body.menuItem.foodName).toBe("Medium Pizza with Bacon");
            expect(response.body.menuItem.price).toBe(11);
            expect(response.body.menuItem.description).toBe("A medium cheesy pizza with Bacon");
        })
    });
    
    describe("POST, when updating info but menuItem doesn't exist", () => {
        test("a 404 response with appropriate error message", async () => {
            const menuItemId = new mongoose.Types.ObjectId();
            const response = await request(app)
                .post("/menuItem/edit")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    updates: {
                        foodName: "Medium Pizza with Bacon",
                        price: 11,
                        description: "A medium cheesy pizza with Bacon"
                    }, 
                    menuItemId
                });

            expect(response.statusCode).toBe(404);
            expect(response.body.message).toBe("Menu item could not be found");
        });
    });

    describe("DELETE, when removing an existing Menu Item", () => {
        test("a 200 response with success message", async () => {
            let menuItem = new MenuItem({
                foodName: "Large Pizza with Chicken",
                restaurantId,
                price: 12,
                description: "A large cheesy pizza with Chicken"
            })

            menuItem = await menuItem.save();

            const response = await request(app)
                .delete("/menuItem/remove")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId: menuItem._id});

            expect(response.statusCode).toBe(200);
            expect(response.body.message).toBe("Menu item successfully deleted");
        });

        test("the menu item is deleted", async () => {
            let menuItem = new MenuItem({
                foodName: "Large Pizza with Chicken",
                restaurantId,
                price: 12,
                description: "A large cheesy pizza with Chicken"
            })

            menuItem = await menuItem.save();

            const response = await request(app)
                .delete("/menuItem/remove")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId: menuItem._id});

            const allItems = await MenuItem.find({});
            expect(allItems.length).toBe(0);
        });
    });

    describe("DELETE, when removing a Menu Item that doesn't exist", () => {
        test("a 404 response with appropriate error message", async () => {
            const menuItemId = new mongoose.Types.ObjectId();

            const response = await request(app)
                .delete("/menuItem/remove")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId});

            expect(response.statusCode).toBe(404);
            expect(response.body.message).toBe("Menu item could not be found");
        });
    });

    describe("PATCH, when changing a Menu Item to not available", () => {
        test("a 200 response and availability changes", async () => {
            const restaurantId = new mongoose.Types.ObjectId();

            let menuItem = new MenuItem({
                foodName: "Whopper Burger",
                restaurantId,
                price: 7.99,
            });

            menuItem = await menuItem.save();

            const response = await request(app)
                .patch("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId: menuItem._id, toggleStatus: false});

            expect(response.statusCode).toBe(200);

            menuItem = await MenuItem.findById(menuItem._id);
            expect(menuItem.available).toBe(false);

        });
    });

    describe("PATCH, when changing a Menu Item to not available, then available again", () => {
        test("a 200 response and availability changes", async () => {
            const restaurantId = new mongoose.Types.ObjectId();

            let menuItem = new MenuItem({
                foodName: "Whopper Burger",
                restaurantId,
                price: 7.99,
            });

            menuItem = await menuItem.save();

            let response = await request(app)
                .patch("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId: menuItem._id, toggleStatus: false});

            expect(response.statusCode).toBe(200);

            menuItem = await MenuItem.findById(menuItem._id);
            expect(menuItem.available).toBe(false);

            response = await request(app)
                .patch("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send({menuItemId: menuItem._id, toggleStatus: true});

            expect(response.statusCode).toBe(200);

            menuItem = await MenuItem.findById(menuItem._id);
            expect(menuItem.available).toBe(true);
        });
    });

    describe("PATCH, when no menuItemId provided", () => {
        test("", async () => {
            const restaurantId = new mongoose.Types.ObjectId();

            let menuItem = new MenuItem({
                foodName: "Whopper Burger",
                restaurantId,
                price: 7.99,
            });

            menuItem = await menuItem.save();

            let response = await request(app)
                .patch("/menuItem")
                .set("Authorization", `Bearer ${token}`)
                .send();

            expect(response.statusCode).toBe(400);
            expect(response.body.message).toBe("Missing menuItemId or toggleStatus");
        });
    });
});