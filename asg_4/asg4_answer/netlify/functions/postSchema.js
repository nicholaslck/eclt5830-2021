const mongoose = require("mongoose");

// You are welcome to change the schema
const postSchema = new mongoose.Schema({
  title: String,
  contents: String,
  description: String,
  featureImageUrl: String,
});

module.exports = mongoose.model("posts", postSchema);
