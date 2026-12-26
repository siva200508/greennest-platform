const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err.message));

const Order = mongoose.model("Order", new mongoose.Schema({
  name: String, phone: String, address: String,
  items: Array, total: Number
}));

const Booking = mongoose.model("Booking", new mongoose.Schema({
  name: String, phone: String, service: String,
  date: String, time: String, address: String
}));

app.post("/api/order", async (req, res) => {
  await new Order(req.body).save();
  res.json({ message: "Order saved" });
});

app.post("/api/booking", async (req, res) => {
  await new Booking(req.body).save();
  res.json({ message: "Booking saved" });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));