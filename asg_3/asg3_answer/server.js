const mongoose = require("mongoose");
const express = require("express");
const app = express();
app.use(express.json());

// Replace the uri string with your MongoDB deployment's connection string.
const uri = "mongodb+srv://";

const postSchema = new mongoose.Schema({
  title: String,
  description: String,
  contents: String,
});

app.get("/posts", async function (req, res) {
  const conn = await mongoose.connect(uri);
  const model = conn.model("posts", postSchema);
  let posts = [];
  if (!req.query || Object.keys(req.query).length === 0) {
    // TODO: a) Return all post
    console.log("get");
    try {
      posts = await model.find({});
    } catch (ex) {
      console.error(ex);
    } finally {
      conn.connection.close();
      res.json(posts);
    }
  } else {
    // TODO: b) Find posts based on matched key/value, return an array of them
    try {
      console.log
      posts = await model.find(req.query);
    } catch (ex) {
      console.error(ex);
    } finally {
      conn.connection.close();
      res.json(posts);
    }
  }
});

app.get("/posts/:post_id", async function (req, res) {
  const conn = await mongoose.connect(uri);
  // TODO: c) Find post based on its id, return it
  const model = conn.model("Posts", postSchema);
  console.log(req.params); // you can remove this line
  const id = req.params.post_id;
  let post = {};
  try {
    post = await model.findById(id);
  } catch (ex) {
    console.error(ex);
  } finally {
    conn.connection.close();
    res.json(post);
  }
});

app.post("/posts", async function (req, res) {
  const conn = await mongoose.connect(uri);
  // TODO: d) Insert a new post into collection
  const model = conn.model("Posts", postSchema);
  console.log(req.body); // you can remove this line
  try {
    let post = new model();
    post.title = req.body.title;
    post.description = req.body.description;
    post.contents = req.body.contents;

    post = await post.save();
    console.log(post._id);
    res.json({_id: post._id});
  } catch (ex) {
    console.error(ex);
    res.json({});
  } finally {
    conn.connection.close();
  }
});

// !! This line must be at the bottom
const port = 3001;
app.listen(port, () =>
  console.log(`API server listening at http://localhost:${port}`)
);
