const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [
    {
      food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" },
      quantity: Number
    }
  ],
  totalAmount: Number,
  paymentProof: String,
  inventoryDeducted: { type: Boolean, default: false },
  status: {
    type: String,
    enum: [
      "Pending Payment Approval",
      "Confirmed",
      "Ready for Pickup",
      "Completed",
      "Cancelled"
    ],
    default: "Pending Payment Approval"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);