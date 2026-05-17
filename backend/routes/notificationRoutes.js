const router = require("express").Router();
const Notification = require("../models/Notification");
const { verifyToken } = require("../middleware/auth");

// Get notifications for a user or admin
router.get("/:userId", verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    let query = {};
    if (req.user.role === "admin") {
      query = { forAdmin: true };
    } else {
      if (req.user.id !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      query = { user: userId };
    }

    const notifications = await Notification.find(query).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark notification as read
router.post("/read/:id", verifyToken, async (req, res) => {
  try {
    const notif = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(notif);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
