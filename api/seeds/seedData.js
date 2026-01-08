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
    const restaurant3Id = new mongoose.Types.ObjectId();
    const restaurant4Id = new mongoose.Types.ObjectId();
    const restaurant5Id = new mongoose.Types.ObjectId();
    const restaurant6Id = new mongoose.Types.ObjectId();
    const restaurant7Id = new mongoose.Types.ObjectId();
    const restaurant8Id = new mongoose.Types.ObjectId();
    const restaurant9Id = new mongoose.Types.ObjectId();
    const restaurant10Id = new mongoose.Types.ObjectId();
    const restaurant11Id = new mongoose.Types.ObjectId();
    const restaurant12Id = new mongoose.Types.ObjectId();
    const restaurant13Id = new mongoose.Types.ObjectId();
    const restaurant14Id = new mongoose.Types.ObjectId();
    const restaurant15Id = new mongoose.Types.ObjectId();



    const menuItem1Id = new mongoose.Types.ObjectId();
    const menuItem2Id = new mongoose.Types.ObjectId();
    const menuItem3Id = new mongoose.Types.ObjectId();
    const menuItem4Id = new mongoose.Types.ObjectId();
    const menuItem5Id = new mongoose.Types.ObjectId();
    const menuItem6Id = new mongoose.Types.ObjectId();
    const menuItem7Id = new mongoose.Types.ObjectId();
    const menuItem8Id = new mongoose.Types.ObjectId();
    const menuItem9Id = new mongoose.Types.ObjectId();
    const menuItem10Id = new mongoose.Types.ObjectId();
    const menuItem11Id = new mongoose.Types.ObjectId();
    const menuItem12Id = new mongoose.Types.ObjectId();
    const menuItem13Id = new mongoose.Types.ObjectId();
    const menuItem14Id = new mongoose.Types.ObjectId();
    const menuItem15Id = new mongoose.Types.ObjectId();
    const menuItem16Id = new mongoose.Types.ObjectId();
    const menuItem17Id = new mongoose.Types.ObjectId();
    const menuItem18Id = new mongoose.Types.ObjectId();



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
        image: "https://cdn.soglos.com/images/food-drink/sg-food-mcdonalds-image-2025.jpg?width=730&height=383&rmode=pad&bgcolor=ffffff&quality=85",
        labels: ["Burgers", "Fast Food"],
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
        image: "https://canarywharf.com/wp-content/uploads/2024/03/burger-king3.jpg",
        labels: ["Burgers", "Fast Food"],
      });

      const restaurant3 =  new Restaurant({
        _id: restaurant3Id,
        companyName: "Domino's",
        email: "dominoes@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "You Can't Say Domino's Without Saying 'Mmm'",
        rating: 3,
        image: "https://cdn.dominosmedia.co.uk/i/dominos/1472%20Domino's%20Student_033_Pizza%20Porn%20FINAL?fmt=webp&w=3840&qlt=75",
        labels: ["Pizza", "Vegetarian"],
      });

      const restaurant4 =  new Restaurant({
        _id: restaurant4Id,
        companyName: "Wagamama",
        email: "wagas@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Created to ignite the senses with mouth-watering flavours.",
        rating: 3,
        image: "https://goepsom.com/wp-content/uploads/2023/03/0e8800ed-5261-4e10-81dc-14f4c2190b9c_rwc_2x0x768x602x768.jpg",
        labels: ["Asian", "Vegetarian", "Vegan"],
      });

       const restaurant5 =  new Restaurant({
        _id: restaurant5Id,
        companyName: "Tortilla",
        email: "tortilla@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Fast, Filling, Fresh.",
        rating: 3,
        image: "https://yt3.googleusercontent.com/4qqc4WxkTg9fElX9VxIleECGRwIRY2cObTVNZYPsYSKuEKKM0gAwSUsKMLcT4In_sKchQuo1IA=s900-c-k-c0x00ffffff-no-rj",
        labels: ["Mexican", "Vegetarian", "Vegan"],
      });

      const restaurant6 =  new Restaurant({
        _id: restaurant6Id,
        companyName: "Five Guys",
        email: "fiveguys@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Fast, Filling, Fresh.",
        rating: 3,
        image: "https://cdn.sanity.io/images/smy79myr/production/daffaabe9591b99446db78506d3af84a2a314090-2383x1600.jpg?w=2383&h=1600&q=75&auto=format",
        labels: ["Burgers", "American", "Fast Food"],
      });

      const restaurant7 =  new Restaurant({
        _id: restaurant7Id,
        companyName: "Tossed",
        email: "tossed@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Food to make you feel good.",
        rating: 3,
        image: "https://tosseduk.com/wp-content/uploads/2024/08/TOSSED-SUMMER-2024-22-2-640x640.jpg",
        labels: ["Healthy", "Vegan"],
      });

      const restaurant8 =  new Restaurant({
        _id: restaurant8Id,
        companyName: "Kung Food",
        email: "kungfood@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Where flavour meets tradition.",
        rating: 3,
        image: "https://media.timeout.com/images/106055284/750/562/image.jpg",
        labels: ["Chinese", "Asian"],
      });

      const restaurant9 =  new Restaurant({
        _id: restaurant9Id,
        companyName: "Hot Dog Spot",
        email: "hotdog@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Pure sizzle, pure satisfaction.",
        rating: 3,
        image: "https://www.thetakeout.com/img/gallery/the-best-hot-dog-in-every-state/l-intro-1761230723.jpg",
        labels: ["American"],
      });

      const restaurant10 =  new Restaurant({
        _id: restaurant10Id,
        companyName: "The Real Greek",
        email: "realgreek@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Savour the taste of Greece with every bite.",
        rating: 3,
        image: "https://www.therealgreek.com/wp-content/uploads/2018/11/18.10.04_TheRealGreek_213-1.png",
        labels: ["Healthy", "Mediterranean"],
      });

      const restaurant11 =  new Restaurant({
        _id: restaurant11Id,
        companyName: "Chipotle",
        email: "chiptole@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Food with Integrity.",
        rating: 3,
        image: "https://www.trophyclub.org/ImageRepository/Document?documentId=10395",
        labels: ["Mexican", "Vegetarian"],
      });

      const restaurant12 =  new Restaurant({
        _id: restaurant12Id,
        companyName: "Sheesh",
        email: "sheesh@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Discover fine dining at Sheesh.",
        rating: 3,
        image: "https://tb-static.uber.com/prod/image-proc/processed_images/2cfc6c8211b488038a05d2f46aa40236/20fa9288fdc01be28055baedd768dc37.jpeg",
        labels: ["Mediterranean", "Vegetarian", "Healthy"],
      });

      const restaurant13 =  new Restaurant({
        _id: restaurant13Id,
        companyName: "Subway",
        email: "subway@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Discover fine dining at Sheesh.",
        rating: 3,
        image: "https://tb-static.uber.com/prod/image-proc/processed_images/f45aa76840c07590213d47b61e039592/5283d81c664b43c5f57a3a186d273063.jpeg",
        labels: ["Vegetarian", "Vegan"],
      });

      const restaurant14 =  new Restaurant({
        _id: restaurant14Id,
        companyName: "Jollibee",
        email: "jollibee@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Bida ang Saya!",
        rating: 3,
        image: "https://nmgprod.s3.amazonaws.com/media/file/fc/66/a51c1c3d3f03403480156f9e5dc6/cover_image__0NjjSCjI__1200x680_1.png.960x540_q85_crop_upscale.png",
        labels: ["Fast Food", "Burgers"],
      });

      const restaurant15 =  new Restaurant({
        _id: restaurant15Id,
        companyName: "Thunderbird",
        email: "thunderbird@email.com",
        password: "Example123*",
        address: { postcode: "TW152AE" },
        location: { type: "Point", coordinates: [-0.45557, 51.42999] },
        description: "Serving the most crave-worthy fried chicken.",
        rating: 3,
        image: "https://media.timeout.com/images/105481936/image.jpg",
        labels: ["Fast Food", "Burgers", "American"],
      });


    await restaurant1.save();
    await restaurant2.save();
    await restaurant3.save();
    await restaurant4.save();
    await restaurant5.save();
    await restaurant6.save();
    await restaurant7.save();
    await restaurant8.save();
    await restaurant9.save();
    await restaurant10.save();
    await restaurant11.save();
    await restaurant12.save();
    await restaurant13.save();
    await restaurant14.save();
    await restaurant15.save();

    console.log("Seed restaurants created");

    //Create menuItem
    const menuItems = [
      //mcdonalds / 1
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

      //burger king / 2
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

      //dominos / 3
      {
        _id: menuItem7Id,
        foodName: "Original Cheese & Tomato",
        restaurantId: restaurant3Id,
        price: 9.99,
        description:
          "Our original Cheese & Tomato pizza with even more cheese.",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/244229e6ab30843ef5fafa2d4bd9107e",
        ingredients: [
          "cheese",
        ],
      },

      {
        _id: menuItem8Id,
        foodName: "Pepperoni Passion",
        restaurantId: restaurant3Id,
        price: 12.99,
        description:
          "Extra pepperoni and extra mozzarella cheese on a Domino’s tomato sauce base.",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/310cc0474f80352e95122c2f23c54e8c",
        ingredients: [
          "cheese",
          "pepperoni"
        ],
      },

      {
        _id: menuItem9Id,
        foodName: "Texas BBQ",
        restaurantId: restaurant3Id,
        price: 12.99,
        description:
          "Tangy bbq sauce topped with smoky bacon, chicken breast strips, onions, green and red peppers. ",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/e5cb429c945de03ea73eb33ae5f5e448",
        ingredients: [
          "cheese",
          "bacon",
          "chicken"
        ],
      },

      {
        _id: menuItem10Id,
        foodName: "Hawaiin",
        restaurantId: restaurant3Id,
        price: 12.99,
        description:
          "Ham, pineapple, mushrooms.",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/8a1e02a0c5c2d01544c3e50b43ed5de7",
        ingredients: [
          "cheese",
          "pineapple",
          "mushrooms"
        ],
      },

       {
        _id: menuItem11Id,
        foodName: "The Cheeseburger",
        restaurantId: restaurant3Id,
        price: 12.99,
        description:
          "Double ground beef with fresh tomatoes, onions, sliced gherkins and drizzled with our special burger sauce.",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/7718d6324d0bb7ab6180ebc579d0b016",
        ingredients: [
          "cheese",
          "ground beef",
          "gherkins"
        ],
      },

      {
        _id: menuItem12Id,
        foodName: "Plant-Based Margheri-tastic",
        restaurantId: restaurant3Id,
        price: 12.99,
        description:
          "Tomatoes, herbs and a plant-based cheese alternative on our signature tomato sauce base and our Thin & Crispy base.",
        category: "pizza",
        image:
          "https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_thumb,h_450/f_auto/q_auto/dpr_2.0/v1/uk/dishes/brg_je-uk-dominos/d140b2b9542a3701bd181a794451a06f",
        ingredients: [
          "vegan cheese",
          "tomatoes",
        ],
      },

      //wagamama / 4
      {
        _id: menuItem13Id,
        foodName: "Chicken Katsu Curry",
        restaurantId: restaurant4Id,
        price: 12,
        description:
          "panko chicken. sticky white rice. katsu curry sauce. dressed salad. pickles",
        category: "curry",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/chicken-katsu-2022-750px-min_1.png",
        ingredients: [
          "katsu sauce",
          "chicken",
        ],
      },
      {
        _id: menuItem14Id,
        foodName: "Firecracker Tofu",
        restaurantId: restaurant4Id,
        price: 12,
        description:
          "bold + fiery. mangetout. peppers. onion. hot red chillies. white rice. sesame seeds. shichimi. lime",
        category: "asian",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/tofu_firecracker.png",
        ingredients: [
          "tofu",
          "peppers",
          "rice"
        ],
      },
      {
        _id: menuItem15Id,
        foodName: "Duck Donburi",
        restaurantId: restaurant4Id,
        price: 15,
        description:
          "shredded duck in spicy teriyaki sauce on sticky white rice. shredded carrots. mangetout. sweet potato. cucumber. onion. fried egg.",
        category: "asian",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/grilled_duck.png",
        ingredients: [
          "duck",
          "sweet potato",
          "rice"
        ],
      },
      {
        _id: menuItem16Id,
        foodName: "Gochujang Pork Belly Ramen",
        restaurantId: restaurant4Id,
        price: 16,
        description:
          "ramen noodles. silky chicken broth. charred sweetcorn. pea shoots. spring onion. tea-stained egg.",
        category: "asian",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/gochuganporkramen_forweb_750x750.png",
        ingredients: [
          "noodles",
          "chicken broth",
          "tea-stained egg"
        ],
      },
      {
        _id: menuItem17Id,
        foodName: "Salmon Teriyaki Soba",
        restaurantId: restaurant4Id,
        price: 13,
        description:
          "soba noodles in teriyaki sauce + curry oil. salmon. mangetout. bok choi. onion. chilli. beansprouts. coriander.",
        category: "asian",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/teriyaki-salmon-soba_teppanyaki_web_image_750x750px.png",
        ingredients: [
          "soba noodles",
          "salmon",
          "coriander"
        ],
      },
      {
        _id: menuItem18Id,
        foodName: "Thai Beef Salad",
        restaurantId: restaurant4Id,
        price: 12.99,
        description:
          "marinated steak. mixed leaves in a zesty yuzu sauce. asian slaw. beetroot. red radish. edamame beans. crushed sunflower seeds. chilli",
        category: "asian",
        image:
          "https://www.wagamama.com/_ipx/q_70/https://images.tenkites.com/wagamamauk/menuitem/thai-beef-salad_soulful-bowls-web-image-750x750px.png",
        ingredients: [
          "steak",
          "slawn=",
          "coriander"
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
