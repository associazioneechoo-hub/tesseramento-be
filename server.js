require("dotenv").config({
  path: require("path").resolve(__dirname, ".env"),
});

const express = require("express");
const cors = require("cors");

const stripeRoutes = require("./routes/stripe.routes");
const stripeWebhookRoutes = require("./routes/stripe.webhook.routes");

const app = express();

app.use(cors());

// webhook PRIMA di express.json()
app.use("/api/stripe", stripeWebhookRoutes);

// tutto il resto DOPO
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Backend tesseramento attivo" });
});

app.use("/api/stripe", stripeRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server attivo su http://localhost:${PORT}`);
});
