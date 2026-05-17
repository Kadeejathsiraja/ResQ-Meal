const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: String,
  image: String,
  quantity: Number,
  originalPrice: Number,
  discountedPrice: Number,
  hotel: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Food", foodSchema);