const net = require("net");

const server = net.createServer(function (socket) {
  // TODO: (a) code here to receive client data
  socket.setEncoding("utf8");
  socket.on("data", function (data) {
    console.log(data);
    socket.end();
  });
});

server.listen(3000, "127.0.0.1", function () {
  console.log("opened server on:", server.address());
});
