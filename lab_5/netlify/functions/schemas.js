const mongoose = require("mongoose");

// You are welcome to change the schema
const messageSchema = new mongoose.Schema({
  email: String,
  message: String,
  datetime: String,
});

module.exports = messageSchema
