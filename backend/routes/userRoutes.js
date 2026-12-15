const express = require("express");
const User = require("../models/User");
const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, adminOnly, async (req, res) => {
    try {
        const users = await User.find({ role: "user" })
            .select("name email role")
            .sort({ name: 1 });

        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch users"
        });
    }
});

module.exports = router;