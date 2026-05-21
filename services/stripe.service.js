const Stripe = require("stripe");

//console.log("secrek key ", process.env.STRIPE_SECRET_KEY);

function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY non caricata");
  }

  return Stripe(secretKey);
}

async function createCheckoutSession({ nome, cognome, email }) {
  const stripe = getStripeClient();

  return await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: email,

    line_items: [
      {
        price_data: {
          currency: "eur",
          product_data: {
            name: "Tessera Associazione Echoo",
          },
          unit_amount: 1000,
        },
        quantity: 1,
      },
    ],

    metadata: {
      nome,
      cognome,
      email,
    },

    success_url: `${process.env.CLIENT_URL}/success`,
    cancel_url: `${process.env.CLIENT_URL}/cancel`,
  });
}

module.exports = {
  createCheckoutSession,
};
