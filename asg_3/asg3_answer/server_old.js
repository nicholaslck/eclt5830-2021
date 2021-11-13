const { MongoClient, ObjectId } = require("mongodb");
const express = require("express");
const app = express();
app.use(express.json());
// TODO: Replace the uri string with your MongoDB deployment's connection string.
const uri =
  "mongodb+srv://asg3:1qaz2wsx3edc@cluster-asg3.sov42.mongodb.net/myFirstDatabase?retryWrites=true&w=majority";
const database = "my_db";

const getClient = async () => {
  const client = new MongoClient(uri);
  return await client.connect();
};

app.get("/posts", async function (req, res) {
  if (!req.query || Object.keys(req.query).length === 0) {
    // TODO: a)
    const client = await getClient();
    const posts = await client
      .db(database)
      .collection("posts")
      .find({})
      .toArray();

    res.json(posts);
    await client.close();
  } else {
    // TODO: b)
    const client = await getClient();
    const result = await client
      .db(database)
      .collection("posts")
      .find(req.query)
      .toArray();
    res.json(result);
    await client.close();
  }
});

app.get("/posts/:post_id", async function (req, res) {
  // TODO: c) Return post base on a id
  const client = await getClient();
  const result = await client
    .db(database)
    .collection("posts")
    .findOne({ _id: ObjectId(req.params.post_id) });
  res.json(result);
  await client.close();
});

app.post("/posts", async function (req, res) {
  // TODO: d)
  const client = await getClient();
  const result = await client
    .db(database)
    .collection("posts")
    .insertOne(req.body);
  res.json(result);
  await client.close();
});

// This line must be at the bottom
const port = 3001;
app.listen(port, () =>
  console.log(`API server listening at http://localhost:${port}`)
);
