const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const userRoutes = require("./user/userRoutes");
const registerRoutes = require("./register/registerRoutes");
const technologyRoutes = require("./technology/technologyRoutes");  
const createDefaultAdmin = require("./utils/createAdmin");
const paymentRoutes=require("./payment/paymentRoutes")

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/user", userRoutes);
app.use("/api/register", registerRoutes);
app.use("/api/technology", technologyRoutes); 
app.use("/uploads", express.static("uploads"));
app.use("/api/payment", paymentRoutes);
createDefaultAdmin();

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));