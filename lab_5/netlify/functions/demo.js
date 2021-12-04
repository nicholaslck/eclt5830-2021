exports.handler = async function (event, context) {
    const Model = mongoose.model("Collection", require('./schemas'))

    return {
        statusCode: 200,
        body: JSON.stringify({message: "I am from Netlify Function!!"})
    }
} 