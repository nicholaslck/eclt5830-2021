const { MongoClient } = require("mongodb");
const express = require("express");
const app = express();
app.use(express.json());

// : Replace the uri string with your MongoDB deployment's connection string.
const uri = "mongodb+srv://";
const database = "my_db";

const getClient = async () => {
  const client = new MongoClient(uri);
  return await client.connect();
};

app.get("/posts", async function (req, res) {
  if (!req.query || Object.keys(req.query).length === 0) {
    // TODO: a) Return full list of posts
  } else {
    // TODO: b) Return list of matched posts
    console.log(req.query); // you can remove this line
  }
});

app.get("/posts/:post_id", async function (req, res) {
  // TODO: c) Return a post base on their id
  console.log(req.params); // you can remove this line
});

app.post("/posts", async function (req, res) {
  // TODO: d)
  console.log(req.body); // you can remove this line
});

// This line must be at the bottom
const port = 3001;
app.listen(port, () =>
  console.log(`API server listening at http://localhost:${port}`)
);
