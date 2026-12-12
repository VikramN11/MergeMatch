const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("Hello from the test route!");
});

app.use((req, res) => {
  res.send("Hello from the server!");
});

app.listen(7000, () => {
  console.log("Server is running on port 7000");
});