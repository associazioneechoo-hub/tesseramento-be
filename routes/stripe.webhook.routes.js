const express = require("express");
const Stripe = require("stripe");

const router = express.Router();

function getStripeClient() {
  return Stripe(process.env.STRIPE_SECRET_KEY);
}

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const stripe = getStripeClient();

    const signature = req.headers["stripe-signature"];

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (error) {
      console.error("Webhook signature verification failed:", error.message);
      return res.status(400).send(`Webhook Error: ${error.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      console.log("Pagamento completato:");
      console.log({
        sessionId: session.id,
        email: session.customer_email,
        amount: session.amount_total,
        metadata: session.metadata,
      });

      // Qui dopo agganceremo:
      // 1. Google Sheet
      // 2. invio mail
    }

    res.json({ received: true });
  }
);

module.exports = router;
