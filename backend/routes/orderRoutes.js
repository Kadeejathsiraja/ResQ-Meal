const router = require("express").Router();
const Order = require("../models/Order");
const Food = require("../models/Food");
const Notification = require("../models/Notification");
const { verifyToken, requireRole } = require("../middleware/auth");

// Place Order
router.post("/place", verifyToken, requireRole("user"), async (req, res) => {
  try {
    const { items, totalAmount, paymentProof } = req.body;

    const order = new Order({
      user: req.user.id,
      items,
      totalAmount,
      paymentProof,
      inventoryDeducted: false,
      status: "Pending Payment Approval"
    });

    await order.save();

    // Notify all admins that a new order awaits payment verification.
    await Notification.create({
      forAdmin: true,
      message: `New Order placed for ₹${totalAmount}. Pending payment verification.`
    });

    res.json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all orders (for hotel/admin)
router.get("/", verifyToken, requireRole("admin", "hotel"), async (req, res) => {
  try {
    let orders = await Order.find()
      .populate("user")
      .populate("items.food");

    if (req.user.role === "hotel") {
      orders = orders.filter((order) =>
        (order.items || []).some((item) =>
          item.food?.hotel?.toString?.() === req.user.id
        )
      );
    }

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single user's past orders
router.get("/user/:userId", verifyToken, requireRole("user"), async (req, res) => {
  try {
    if (req.user.id !== req.params.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const orders = await Order.find({ user: req.params.userId })
      .populate("items.food")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status (and handle quantity deduction when confirmed)
router.post("/status/:id", verifyToken, requireRole("admin", "hotel"), async (req, res) => {
  try {
    const nextStatus = req.body.status;
    const orderId = req.params.id;

    const order = await Order.findById(orderId).populate("user").populate("items.food");
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (req.user.role === "hotel") {
      const hasHotelItem = (order.items || []).some((item) => item.food?.hotel?.toString?.() === req.user.id);
      if (!hasHotelItem) {
        return res.status(403).json({ message: "Forbidden" });
      }
      if (nextStatus === "Confirmed") {
        return res.status(403).json({ message: "Only admin can confirm payments" });
      }
    }

    // Reduce quantity only once, when admin confirms payment.
    if (nextStatus === "Confirmed" && !order.inventoryDeducted) {
      const successfulDecrements = [];
      for (const item of order.items) {
        if (!item.food) continue;
        const qty = Number(item.quantity || 0);
        if (!Number.isFinite(qty) || qty <= 0) continue;

        const decRes = await Food.updateOne(
          { _id: item.food._id, quantity: { $gte: qty } },
          { $inc: { quantity: -qty } }
        );

        if (decRes.modifiedCount !== 1) {
          for (const applied of successfulDecrements) {
            await Food.updateOne(
              { _id: applied.foodId },
              { $inc: { quantity: applied.qty } }
            );
          }
          return res.status(400).json({
            message: `Insufficient stock for ${item.food.name || "food item"}`
          });
        }
        successfulDecrements.push({ foodId: item.food._id, qty });
      }

      order.status = "Confirmed";
      order.inventoryDeducted = true;
      await order.save();

      const uniqueHotelIds = new Set();
      for (const item of order.items) {
        if (item.food?.hotel) uniqueHotelIds.add(item.food.hotel.toString());
      }

      // Notify User
      if (order.user?._id) {
        await Notification.create({
          user: order.user._id,
          message: `Your payment was verified! Order ${order._id.toString().slice(-6).toUpperCase()} is now Confirmed. Please pick up your order within 1 AM.`
        });
      }

      // Notify Hotels involved in the order
      for (const hotelId of uniqueHotelIds) {
        await Notification.create({
          user: hotelId,
          message: `New Confirmed Order received. Time to prepare!`
        });
      }

      return res.json(order);
    }

    // For other statuses (or already deducted), just update status.
    order.status = nextStatus;
    await order.save();
    return res.json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;