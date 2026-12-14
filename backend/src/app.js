const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const User = require("./model/user")
const app = express();
dotenv.config();
const PORT = process.env.PORT || 7000;

app.use(express.json());

app.post("/signup", async (req, res) => {
  const user = new User(req.body);

  try {
    await user.save();
    res.send("User created successfully");
  } catch (error) {
    res.status(500).send(`Error creating user: ${error.message}`);
  }
})

connectDB().then(() => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});