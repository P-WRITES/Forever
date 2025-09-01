const express = require("express");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

router = express.Router();

//@route GET /api/orders/my-orders
//@Get logged-in user's orders
//@access private
router.get("/my-orders", protect, async (req, res) => {
  try {
    //find all the orders for the authenticated user
    const orders = await Order.find({ user: req.user._id })
    .populate("user", "name email")
    .sort({
      createdAt: -1,
    }); // sort by most recent order
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Server Error"})
    
  }
});

//@route GET /api/orders/:id
//@ desc get order details by id
//@access private
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!order) {
      return res.status(404).json({ message: "order not found" });

    }

    //return the full order details as the response if the order is found
    res.json(order);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
    
  }
});

module.exports = router;
