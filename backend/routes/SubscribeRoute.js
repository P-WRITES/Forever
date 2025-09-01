const express = require("express");
const Subscriber = require("../models/Subscriber");

const router = express.Router();


//@route POST /api/subscribe
//@ desc handle newsletter subscription
//@access public
router.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({message: "Email is Required"});
  }

  try {
    // check if the email is already subscribed
    let subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      return res.status(400).json({ message: "email is already subscribed"});
    }

    //create a new subscriber
    subscriber = new Subscriber({ email });
    await subscriber.save();

    res.status(200)
    .json({message: "successfully subscribed to the news letter"});

  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Server Error"})
    
  }
});

module.exports = router;
