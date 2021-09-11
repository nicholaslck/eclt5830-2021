var net = require("net");

var client = new net.Socket();

client.connect(3000, "127.0.0.1", function () {
  // TODO: (b) code here to perform action after the connection is made.
  client.write("Hello server! this is client.");
});
