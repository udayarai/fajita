const mongoose = require("mongoose");
const Customer = require("../models/customer"); //calling customer model
const Order = require("../models/order");
const Restaurant = require("../models/restaurant");
const MenuItem = require("../models/menuItem");
const { connectToDatabase } = require("../db/db") //calling existing database connection
require("dotenv").config();
const bcrypt = require("bcrypt");

const seed = async () => {
    try {
        await connectToDatabase(); //connects to mongodb
        console.log("Connected to MongoDB successfully");

        //Deletes old data completely
        await Restaurant.deleteMany({});
        await MenuItem.deleteMany({});
        await Customer.deleteMany({});
        await Order.deleteMany({});

        //create unique object ids for users so we can connect different objects if we need to
        const restaurant1Id = new mongoose.Types.ObjectId();
        const restaurant2Id = new mongoose.Types.ObjectId();

        const menuItem1Id = new mongoose.Types.ObjectId();
        const menuItem2Id = new mongoose.Types.ObjectId();
        const menuItem3Id = new mongoose.Types.ObjectId();
        const menuItem4Id = new mongoose.Types.ObjectId();
        const menuItem5Id = new mongoose.Types.ObjectId();
        const menuItem6Id = new mongoose.Types.ObjectId();



        // Create restaurant
        const restaurants = [
            {
                _id: restaurant1Id,
                companyName: "McDonalds",
                email: "mcdonalds@email.com",
                password: "example123",
                address: "TW153AE",
                description: "Best fast food restaurant in town",
                rating: 3,
                labels: ["burger", "fries"],
            },
            {
                _id: restaurant2Id,
                companyName: "Burger King",
                email: "burgerking@email.com",
                password: "example123",
                address: "TW152AE",
                description: "Experience fast food like a king",
                rating: 3,
                labels: ["burger", "fries"]
            },
        ];

        await Restaurant.insertMany(restaurants);
        console.log("Seed restaurants created");


        //Create menuItem
        const menuItems = [
            {
                _id: menuItem1Id,
                foodName: "Cheese burger",
                restaurantId: restaurant1Id,
                price: 6,
                quantity: 1,
                description: "Burger with cheese, lettuce, sauce, and special patty",
                category: "burger",
                image: "https://en.wikipedia.org/wiki/Cheeseburger#/media/File:Cheeseburger.jpg",
                ingredients: ["onion", "cheese", "sauce"]
            },
            {
                _id: menuItem2Id,
                foodName: "McChicken",
                restaurantId: restaurant1Id,
                price: 5,
                quantity: 1,
                description: "Crispy chicken patty with lettuce and mayo",
                category: "chicken",
                image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/McChicken_sandwich.jpg",
                ingredients: ["chicken patty", "lettuce", "mayo", "bun"]
            },
            {
                _id: menuItem3Id,
                foodName: "Big Mac",
                restaurantId: restaurant1Id,
                price: 7,
                quantity: 1,
                description: "Double beef patties, lettuce, cheese, pickles, special sauce",
                category: "burger",
                image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Big_Mac_hamburger.jpg",
                ingredients: ["beef patties", "lettuce", "cheese", "pickles", "special sauce"]
            },
            {
                _id: menuItem4Id,
                foodName: "Whopper",
                restaurantId: restaurant2Id,
                price: 8,
                quantity: 1,
                description: "Flame-grilled beef patty with lettuce, tomato, mayo, and ketchup",
                category: "burger",
                image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Whopper_hamburger.jpg",
                ingredients: ["beef patty", "lettuce", "tomato", "mayo", "ketchup"]
            },
            {
                _id: menuItem5Id,
                foodName: "Double whopper",
                restaurantId: restaurant2Id,
                price: 7,
                quantity: 1,
                description: "Double whopper burger",
                category: "burger",
                image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/whopper.jpg",
                ingredients: ["beef patty", "lettuce", "tomato", "ketchup"]
            },
            {
                _id: menuItem6Id,
                foodName: "Veggie Burger",
                restaurantId: restaurant2Id,
                price: 6,
                quantity: 1,
                description: "Plant-based patty with lettuce, tomato, and special sauce",
                category: "burger",
                image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Veggie_Burger.jpg",
                ingredients: ["veggie patty", "lettuce", "tomato", "special sauce", "bun"]
            }
        ];


        await MenuItem.insertMany(menuItems);
        console.log("Seed menuItems created");


        //create customer
        const aliceCustomerId = new mongoose.Types.ObjectId();
        const aliceOrderId1 = new mongoose.Types.ObjectId(); //orderIds to reference in orders section of customers
        const aliceOrderId2 = new mongoose.Types.ObjectId();

        const customers = [
            {
                _id: aliceCustomerId,
                firstName: "Alice",
                lastName: "Wonderland",
                email: "alicewonderland@email.com",
                phone: "123456",
                password: "example123",
                address: "123 avenue",
                bankDetails: [
                    {
                        nameOnCard: "Alice Wonderland",
                        cardNumber: "1234123412341234",
                        securityCode: "123",
                        expiryMonth: 5,
                        expiryYear: 2027
                    }
                ],
                orders: [aliceOrderId1, aliceOrderId2]
            }
        ]

        await Customer.insertMany(customers);
        console.log("Seed customers created");

        //create orders
        const orders = [
            {
                _id: aliceOrderId1,
                itemsOrdered: [
                    { itemId: menuItem1Id, quantity: 1 },
                    { itemId: menuItem2Id, quantity: 1 }
                ],
                total: 11, //price = menuItem1 + menuItem2
                restaurantId: restaurant1Id,
                customerId: aliceCustomerId,
                serviceRating: 5
            },
            {
                _id: aliceOrderId2,
                itemsOrdered: [
                    { itemId: menuItem3Id, quantity: 2 },
                    { itemId: menuItem6Id, quantity: 1 }
                ],
                total: 20, // price = menuItem3*2 + menuItem6
                restaurantId: restaurant1Id, // or restaurant2Id depending on menu items
                customerId: aliceCustomerId,
                serviceRating: 4
            }
        ];

        await Order.insertMany(orders);
        console.log("Seed orders created");

        process.exit(0);    //exits the script successfully

    } catch (err) {
        console.error(err); //print the seeding error
        process.exit(1)
    }
}

seed();