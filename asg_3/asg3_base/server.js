const mongoose = require('mongoose');
const express = require("express");
const app = express();
app.use(express.json());

// Replace the uri string with your MongoDB deployment's connection string.
const uri = "mongodb+srv://";
mongoose.connect(uri);

const postSchema = new mongoose.Schema({
  title: String
  // The schema is incomplete...
});

app.get("/posts", async function (req, res) {
  if (!req.query || Object.keys(req.query).length === 0) {
    // TODO: a) Return all posts
  } else {
    // TODO: b) Find posts based on matched key/value, return an array of them
    console.log(req.query); // you can remove this line
  }
});

app.get("/posts/:post_id", async function (req, res) {
  // TODO: c) Find post based on its id, return it
  console.log(req.params); // you can remove this line
});

app.post("/posts", async function (req, res) {
  // TODO: d) Insert a new post into collection
  console.log(req.body); // you can remove this line
});

// !! This line must be at the bottom
const port = 3001;
app.listen(port, () =>
  console.log(`API server listening at http://localhost:${port}`)
);
