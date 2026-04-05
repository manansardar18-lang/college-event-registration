const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/register", (req, res) => {
  const data = req.body;

  let db = [];
  if (fs.existsSync("db.json")) {
    db = JSON.parse(fs.readFileSync("db.json"));
  }

  db.push(data);

  fs.writeFileSync("db.json", JSON.stringify(db, null, 2));

  res.send({ message: "Saved successfully" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});