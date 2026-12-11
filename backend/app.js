const express = require("express");
const userRoutes = require("./routers/userRouter");
const hostpitalRoutes = require("./routers/hospitalRouter");
const bloodbankRoutes = require("./routers/bloodbankRouter");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const app = express();

app.use(cors({
    origin: process.env.FRONTEND, 
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
// app.use("/uploads", express.static("uploads"));
app.use("/auth/api", userRoutes);
app.use("/hospital/api", hostpitalRoutes);
app.use("/bloodbank/api", bloodbankRoutes);
// app.use("/", (req, res) => {
//   res.send("this is running");
// });
module.exports = app;