const net = require("net");
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

const client = new net.Socket();

const argv = process.argv || [];
const inputs = argv.slice(2).join(" ");

client.setEncoding("utf8");
client.on("data", (data) => {
  console.log(data);
});

client.connect(3000, "127.0.0.1", function () {
  readline.on("line", (input) => {
    client.write(input)
  })
});
