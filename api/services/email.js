const nodemailer = require("nodemailer"); //module reqd to send email 
const Order = require("../models/order");
const Customer = require("../models/customer"); //your customer schema

async function sendEmailConfirmation(orderId) {
    try {
        //find the order
        const order = await Order.findById(orderId);
        if (!order) {
            throw new Error("Order not found");
        }

        //find customer and customer email
        const customer = await Customer.findById(order.customerId);
        if (!customer) {
            throw new Error("Customer not found");
        }

        const customerEmail = customer.email; //note customer email must be actual email to receive
        console.log(customerEmail);

        //SMTP Transport
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST, //e.g. "smtp.gmail.com" or "smtp.sendgrid.net"
            port: 587,        //recommended default for email client
            secure: false,    //TLS starts automatically on port 587
            auth: {
                user: process.env.SMTP_USER,  //Gmail: your email, SendGrid: "apikey"
                pass: process.env.SMTP_PASS   //Gmail: app password, SendGrid: API key
            }
        });

        //Email content for old email client, text readers
        const emailContent = `
            Hi ${customer.firstName},

            Thank you for your order! Here's a summary of your order:

            ${order.itemsOrdered.map(item => `- ${item.foodName} x ${item.quantity} (£${item.price})`).join("\n")}

            Total: £${order.total.toFixed(2)}
        `;

        const itemsList = order.itemsOrdered
            .map(item => `
            <tr>
                <td style="padding: 8px 0;">
                    ${item.foodName} x ${item.quantity}
                </td>
                <td style="padding: 8px 0; text-align: right;">
                    £${item.price.toFixed(2)}
                </td>
            </tr>
        `).join("");

        //html content default
        const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px; padding: 20px; color: #333;">
            <h2 style="color: #e67e22; text-align: center;">Meal Dash</h2>
            <p>Hi ${customer.firstName},</p>
            <p>Thank you for your order! Here is your summary:</p>
            
            <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="border-bottom: 2px solid #e67e22;">
                <th style="text-align: left; padding-bottom: 10px;">Item</th>
                <th style="text-align: right; padding-bottom: 10px;">Price</th>
                </tr>
            </thead>
            <tbody>
                ${itemsList}
            </tbody>
            </table>
            
            <div style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-radius: 5px; text-align: right;">
            <strong style="font-size: 18px;">Total: £${order.total.toFixed(2)}</strong>
            </div>
            
            <p style="font-size: 12px; color: #777; margin-top: 30px; text-align: center;">
            If you have any questions, reply to this email. <br>
            © 2026 Meal Dash
            </p>
        </div>
        `;

        await transporter.sendMail({
            from: process.env.FROM_EMAIL,   //senders email
            to: customerEmail,
            subject: "Meal dash order confirmation",
            text: emailContent,
            html: htmlContent
        })

    } catch (err) {
        console.error("Error sending email !", err)
    }

}

module.exports = {
    sendEmailConfirmation
};