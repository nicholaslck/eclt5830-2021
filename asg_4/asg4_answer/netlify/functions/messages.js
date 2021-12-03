const mongoose = require("mongoose");

// Reference: https://docs.netlify.com/functions/build-with-javascript/#synchronous-function-format
exports.handler = async function (event, context) {
  // await mongoose.connect("mongodb+srv://");
  // const collection = await Collection.find()
  // await mongoose.connection.close()
  // console.log(event);
  const conn = mongoose.createConnection(
    "mongodb+srv://asg4:1qaz2wsx@lab-3-before.sov42.mongodb.net/asg4-db?retryWrites=true&w=majority"
  );
  const MessageModel = conn.model("messages", require("./schemas"));

  let response = { statusCode: 200 };

  try {
    if (event.httpMethod === "GET") {
      const results = await MessageModel.find();
      response.statusCode = 200;
      response.body = JSON.stringify(results);

    } else if (event.httpMethod === "POST" && event.body) {
      const json = JSON.parse(event.body);
      const newMessage = new MessageModel({
        email: json.email,
        message: json.message,
        datetime: new Date().toISOString(),
      });
      await newMessage.save();
      const results = await MessageModel.find()
      response.statusCode = 200;
      response.body = JSON.stringify(results);

    } else {
      response.statusCode = 405;
    }
  } catch (ex) {
    response.statusCode = 500;
    response.body = `${ex.message}`;
  } finally {
    conn.close();
  }

  return response;
};
