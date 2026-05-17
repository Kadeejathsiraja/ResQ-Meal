const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { verifyToken, requireRole } = require("../middleware/auth");

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, place } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "name, email, password, and role are required" });
    }
    if (!["user", "hotel"].includes(role)) {
      return res.status(400).json({ message: "Invalid role for public registration" });
    }
    if (role === "hotel" && !place?.trim()) {
      return res.status(400).json({ message: "Place is required for hotel registration" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      place: role === "hotel" ? place.trim() : "",
      role,
      approved: role === "hotel" ? false : true
    });

    await user.save();
    res.json({ message: "User registered successfully" });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.status(400).json("User not found");

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (user.role === "hotel" && !user.approved) {
      return res.status(403).json("Hotel not approved yet");
    }
    if (!isMatch) return res.status(400).json("Invalid credentials");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    const safeUser = user.toObject();
    delete safeUser.password;
    res.json({ token, user: safeUser });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all hotels
router.get("/hotels", verifyToken, async (req, res) => {
  try {
    const hotels = await User.find({ role: "hotel" }).select("-password");
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Approve hotel
router.post("/approve-hotel/:id", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const hotel = await User.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );

    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reject hotel
router.post("/reject-hotel/:id", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json("Hotel rejected");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all users
router.get("/users", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;