const mongoose = require("mongoose");
const Customer = require("../models/customer"); //calling customer model
const Order = require("../models/order");
const { Restaurant } = require("../models/restaurant");
const MenuItem = require("../models/menuItem");
const { connectToDatabase } = require("../db/db"); //calling existing database connection
require("dotenv").config();
const bcrypt = require("bcrypt");

const SALT_WORK_FACTOR = 10;

//helper function to hash passwords
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
  return await bcrypt.hash(password, salt);
};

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
    const restaurant1 = new Restaurant({
        _id: restaurant1Id,
        companyName: "McDonalds",
        email: "mcdonalds@email.com",
        password: "example123",
        address: { postcode: "TW153AE" },
        location: { type: "Point", coordinates: [-0.47652, 51.4419] },
        description: "Best fast food restaurant in town",
        rating: 3,
        labels: ["Burger", "Fries", "Fast food"],
      });

    const restaurant2 =  new Restaurant({
        _id: restaurant2Id,
        companyName: "Burger King",
        email: "burgerking@email.com",
        password: "example123",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Experience fast food like a king",
        rating: 3,
        labels: ["Burger", "Fries", "Fast food"],
      });

    await restaurant1.save();
    await restaurant2.save();
    console.log("Seed restaurants created");

    //Create menuItem
    const menuItems = [
      {
        _id: menuItem1Id,
        foodName: "Cheese burger",
        restaurantId: restaurant1Id,
        price: 6,
        description: "Burger with cheese, lettuce, sauce, and special patty",
        category: "burger",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cheeseburger.jpg/1280px-Cheeseburger.jpg",
        ingredients: ["onion", "cheese", "sauce"],
      },
      {
        _id: menuItem2Id,
        foodName: "McChicken",
        restaurantId: restaurant1Id,
        price: 5,
        description: "Crispy chicken patty with lettuce and mayo",
        category: "chicken",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/1/1c/McD-McChicken.jpg",
        ingredients: ["chicken patty", "lettuce", "mayo", "bun"],
      },
      {
        _id: menuItem3Id,
        foodName: "Big Mac",
        restaurantId: restaurant1Id,
        price: 7,
        description:
          "Double beef patties, lettuce, cheese, pickles, special sauce",
        category: "burger",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/9/9a/Big_Mac_hamburger.jpg",
        ingredients: [
          "beef patties",
          "lettuce",
          "cheese",
          "pickles",
          "special sauce",
        ],
      },
      {
        _id: menuItem4Id,
        foodName: "Whopper",
        restaurantId: restaurant2Id,
        price: 8,
        description:
          "Flame-grilled beef patty with lettuce, tomato, mayo, and ketchup",
        category: "burger",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/b/b8/WHOPPER_with_Cheese%2C_at_Burger_King_%282014.05.04%29.jpg",
        ingredients: ["beef patty", "lettuce", "tomato", "mayo", "ketchup"],
      },
      {
        _id: menuItem5Id,
        foodName: "Double whopper",
        restaurantId: restaurant2Id,
        price: 7,
        description: "Double whopper burger",
        category: "burger",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/BurgerKing_Double_Whopper.jpg/640px-BurgerKing_Double_Whopper.jpg",
        ingredients: ["beef patty", "lettuce", "tomato", "ketchup"],
      },
      {
        _id: menuItem6Id,
        foodName: "Veggie Burger",
        restaurantId: restaurant2Id,
        price: 6,
        description:
          "Plant-based patty with lettuce, tomato, and special sauce",
        category: "burger",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Impossible_Whopper_1.jpg/640px-Impossible_Whopper_1.jpg",
        ingredients: [
          "veggie patty",
          "lettuce",
          "tomato",
          "special sauce",
          "bun",
        ],
      },
    ];

    await MenuItem.insertMany(menuItems);
    console.log("Seed menuItems created");

    //create customer
    const aliceCustomerId = new mongoose.Types.ObjectId();
    const aliceOrderId1 = new mongoose.Types.ObjectId(); //orderIds to reference in orders section of customers
    const aliceOrderId2 = new mongoose.Types.ObjectId();
    const aliceOrderId3 = new mongoose.Types.ObjectId();

    const customers = [
      {
        _id: aliceCustomerId,
        firstName: "Alice",
        lastName: "Wonderland",
        email: "alicewonderland@email.com",
        phone: "123456",
        password: await hashPassword("example123"),
        address: { postcode: "W3 7RG" },
        location: { type: "Point", coordinates: [-0.2676, 51.5107] },
        bankDetails: [
          {
            nameOnCard: "Alice Wonderland",
            cardNumber: "1234123412341234",
            securityCode: "123",
            expiryMonth: 5,
            expiryYear: 2027,
          },
        ],
        orders: [aliceOrderId1, aliceOrderId2, aliceOrderId3],
      },
    ];

    await Customer.insertMany(customers);
    console.log("Seed customers created");

    //create orders
    const orders = [
      {
        _id: aliceOrderId1,
        itemsOrdered: [
          { item: menuItem1Id, quantity: 1, foodName: "Cheese burger", price: 6 },
          { item: menuItem2Id, quantity: 1, foodName: "McChicken", price: 5 },
        ],
        total: 11, //price = menuItem1 + menuItem2
        restaurantId: restaurant1Id,
        customerId: aliceCustomerId,
        serviceRating: 5,
      },
      {
        _id: aliceOrderId2,
        itemsOrdered: [
          { item: menuItem3Id, quantity: 2, foodName: "Big Mac", price: 7 }
        ],
        total: 20, // price = menuItem3*2 + menuItem6
        restaurantId: restaurant1Id, // or restaurant2Id depending on menu items
        customerId: aliceCustomerId,
        serviceRating: 4,
      },
      {
        _id: aliceOrderId3,
        itemsOrdered: [
          { item: menuItem5Id, quantity: 2, foodName: "Double whopper", price: 7 },
          { item: menuItem6Id, quantity: 2, foodName: "Veggie Burger", price: 6 },
        ],
        total: 26, 
        restaurantId: restaurant2Id, 
        customerId: aliceCustomerId,
        serviceRating: 5,
      },
    ];

    await Order.insertMany(orders);
    console.log("Seed orders created");

    process.exit(0); //exits the script successfully
  } catch (err) {
    console.error(err); //print the seeding error
    process.exit(1);
  }
};

seed();
