const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/ProductRoutes");
const cartRoutes = require("./routes/CartRoutes");
const checkoutRoutes = require("./routes/CheckoutRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const uploadRoutes = require("./routes/UploadRoutes");
const subscribeRoute = require("./routes/SubscribeRoute");
const adminRoutes = require("./routes/AdminRoutes");
const productAdminRoutes = require("./routes/ProductAdminRoutes");
const adminOrderRoutes = require("./routes/AdminOrderRoutes");

const app = express();

dotenv.config();

//connect to MongoDb data base
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));





const PORT = process.env.PORT || 3000;



app.get("/", (req, res) => {
  res.send("WELCOME TO PETMAM API");
});

//API ROutes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/", subscribeRoute);


//Admin routes
app.use("/api/admin/users", adminRoutes);
app.use("/api/admin/products", productAdminRoutes);
app.use('/api/admin/products', productRoutes);
app.use("/api/admin/orders", adminOrderRoutes);

app.listen(PORT , () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});