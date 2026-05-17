const router = require("express").Router();
const Food = require("../models/Food");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { verifyToken, requireRole } = require("../middleware/auth");

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Add food
router.post("/add", verifyToken, requireRole("hotel"), upload.single("imageFile"), async (req, res) => {
  try {
    const { name, quantity, originalPrice, discountedPrice } = req.body;
    
    // Support either uploaded file or a plain URL string
    let imageUrl = req.body.image || ""; 
    
    if (req.file) {
      imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const food = new Food({
      name,
      quantity: Math.max(0, Math.floor(Number(quantity || 0))),
      originalPrice: Number(originalPrice || 0),
      discountedPrice: Number(discountedPrice || 0),
      hotel: req.user.id,
      image: imageUrl
    });
    
    await food.save();
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all food
router.get("/", verifyToken, async (req, res) => {
  try {
    const foods = await Food.find().populate("hotel");
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin updates quantity directly
router.patch("/:id/quantity", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const quantity = Math.max(0, Math.floor(Number(req.body.quantity || 0)));
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    ).populate("hotel");
    if (!food) return res.status(404).json({ message: "Food not found" });
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Hotel/Admin update food details
router.patch("/:id", verifyToken, requireRole("hotel", "admin"), async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    if (req.user.role === "hotel" && food.hotel.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const updates = {};
    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.quantity !== undefined) updates.quantity = Math.max(0, Math.floor(Number(req.body.quantity || 0)));
    if (req.body.originalPrice !== undefined) updates.originalPrice = Number(req.body.originalPrice || 0);
    if (req.body.discountedPrice !== undefined) updates.discountedPrice = Number(req.body.discountedPrice || 0);
    if (req.body.image !== undefined) updates.image = req.body.image;

    const updated = await Food.findByIdAndUpdate(req.params.id, updates, { new: true }).populate("hotel");
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Hotel/Admin delete food
router.delete("/:id", verifyToken, requireRole("hotel", "admin"), async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    if (req.user.role === "hotel" && food.hotel.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Food deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;