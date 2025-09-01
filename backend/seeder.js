const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/user");
const Cart = require("./models/Cart");
const products = require("./data/products");
const user = require("./models/user");

dotenv.config();

//connect to MongoDb
mongoose.connect(process.env.MONGO_URI);

//function to seed data

const seedData = async () => {
  try {
    //clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    //create a default admin user
    const createdUser = await user.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    });

    //assign default user id to each product
    const userID = createdUser._id;

    //append  user ID
    const sampleProducts = products.map((product) => {
      return { ...product, user: userID };
    });

    //insert the products into the database
    await Product.insertMany(sampleProducts);

    console.log("Product data seeded successfully");
    process.exit();

  } catch (error) {
    console.error("Error Seeding the data", error);
    process.exit(1);
    
  }
};


seedData();