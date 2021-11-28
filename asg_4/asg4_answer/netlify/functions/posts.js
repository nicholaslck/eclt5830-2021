
const mongoose = require('mongoose');

const Post = require('./postSchema');

exports.handler = async function (event, context) {
    await mongoose.connect("mongodb+srv://asg4:1qaz2wsx@lab-3-before.sov42.mongodb.net/asg4-db");
    const posts = await Post.find()
    await mongoose.connection.close()
    
    // your server-side functionality
    return {
        statusCode: 200,
        body: JSON.stringify(posts),
    };
};
