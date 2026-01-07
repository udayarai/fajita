const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/order");
const MenuItem = require("../models/menuItem");

const createCheckoutSession = async (req, res) => {
    try {
        const { items, restaurantId } = req.body;

        //data validation
        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items provided" });
        }

        if (!restaurantId) {
            return res.status(400).json({ message: "Restaurant ID missing" });
        }

        let order;
        
        try {
             order = await Order.create({
                customerId: session.metadata.userId,
                restaurantId: session.metadata.restaurantId,
                total: session.amount_total / 100,     //pence to pounds
                itemsOrdered: JSON.parse(session.metadata.items),
                createdAt: new Date(),
                paymentStatus: 'pending',
            });
            console.log("Webhook triggered and order successfully created.")
        } catch (err) {
            console.error("Error creating order:", err);
            return res.status(500).send("Internal Server Error");
        }
    

        //stripe's API requires line_items to be snake case
        //line_items is an array of objs where each obj follows stripe API schema
        const line_items = await Promise.all( //waits for all databases queries
            items.map(async (item) => {
                const menuItem = await MenuItem.findById(item.item); //finds by item id

                if (!menuItem) {
                    throw new Error("Menu item not found");
                }

                return {
                    //anythng with _ are predefined stripe keys
                    price_data: {
                        currency: "gbp",
                        product_data: {
                            name: menuItem.foodName,
                        },
                        unit_amount: Math.round(menuItem.price * 100), //need to convert to pence
                    },
                    quantity: item.quantity,
                };
            })
        );

        //create session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items,
            success_url: `http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order._id}`,
            cancel_url: `http://localhost:5173/menuItem/order-summary?order_id=${order._id}`,
            metadata: {                    //stripe doesnt do anything with this, it stores and sends back to us when payment is successful, helps understand who paid for what
                userId: req.user_id,
                restaurantId,
                items: JSON.stringify(items),
                orderId: order._id.toString(),
            },
        });

        res.json({ url: session.url }); //send a JSON response that contains a URL
    } catch (err) {
        console.error("Stripe checkout error:", err);
        res.status(500).json({ message: "Failed to create checkout session" });
    }
};

const PaymentController = {
    createCheckoutSession
};

module.exports = PaymentController;