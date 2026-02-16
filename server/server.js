import express from "express";
import cors from "cors";
import Stripe from "stripe";
import dotenv from "dotenv";

// Load .env explicitly
dotenv.config();

const stripeKey = process.env.STRIPE_SECRET_KEY;

if (!stripeKey) {
    console.error("ERROR: STRIPE_SECRET_KEY not found in .env file");
    process.exit(1);
}

// Initialize Stripe with your Secret Key
const stripe = new Stripe(stripeKey);

console.log(`Stripe Key Loaded: ${stripeKey.substring(0, 8)}...`);

const app = express();

app.use(cors());
app.use(express.json());

app.post("/create-payment-intent", async (req, res) => {
    const { amount, currency } = req.body;

    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount, // amount in cents
            currency: currency || "eur",
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.send({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error) {
        console.error("Stripe Error:", error);
        res.status(500).send({ error: error.message });
    }
});

const PORT = 4242;
app.listen(PORT, () => console.log(`Node server listening on port ${PORT}!`));
