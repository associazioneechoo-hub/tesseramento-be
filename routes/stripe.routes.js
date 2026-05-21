const express = require("express");
const router = express.Router();

const { createCheckoutSession } = require("../services/stripe.service");

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { nome, cognome, email } = req.body;

    if (!nome || !cognome || !email) {
      return res.status(400).json({ error: "Dati mancanti" });
    }

    const session = await createCheckoutSession({
      nome,
      cognome,
      email,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Errore Stripe:", error);
    res.status(500).json({ error: "Errore creazione pagamento" });
  }
});

module.exports = router;
