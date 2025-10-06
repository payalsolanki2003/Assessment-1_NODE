const express = require("express");

const app = express();
const PORT = 3000;

app.get("/greet", (req, res) => {
  res.send("Hello node js!");
});

app.listen(PORT);
