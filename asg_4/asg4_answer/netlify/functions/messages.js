// const mongoose = require('mongoose');

// Reference: https://docs.netlify.com/functions/build-with-javascript/#synchronous-function-format
exports.handler = async function (event, context) {

    // await mongoose.connect("mongodb+srv://");
    // const collection = await Collection.find()
    // await mongoose.connection.close()

    console.log(event)
    
    return {
        statusCode: 200,
        body: JSON.stringify({value: "Now you see me ;)"}),
    };
};
