const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const moviesRoutes = require("./routes/movies");
const reviewRoutes = require("./routes/reviews");
const subscriptionRoutes = require("./routes/subscription");
require("dotenv").config({ path: "./.env" });
const app = express();
const cors = require("cors");
app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/saved", moviesRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/subscription", subscriptionRoutes);
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const mongoUri = process.env.MONGODB_CONNECTION_LINK || "mongodb://localhost:27017/streamifyott";

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to mongo Successful");
  } catch (error) {
    console.log(error.message);
  }
};

connectToMongo();
