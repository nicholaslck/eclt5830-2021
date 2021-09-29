const net = require("net");

let totalLikes = 0;

const likeResponse = (data) => {
  return JSON.stringify({
    total_likes: data
  })
}

const server = net.createServer(function (socket) {
  // TODO: (a) code here to receive client data
  socket.setEncoding("utf8");
  socket.on("data", function (data) {
    console.log(data);
    if (data === "hello") {
      socket.write("world");
    }
    else if (data === 'like') {
      totalLikes += 1;
      socket.write(likeResponse(totalLikes))
    }
    else if (data === 'unlike') {
      totalLikes = Math.max(0, totalLikes - 1);
      socket.write(likeResponse(totalLikes))
    }
    else if (data.length > 0 && data.split(' ')) {
      const list = data.split(' ');
      const sum = list.reduce((pre, cur) => pre + parseInt(cur), 0)
      socket.write(sum + '');
    }
    socket.end();
  });
});

server.listen(3000, "127.0.0.1", function () {
  console.log("opened server on:", server.address());
});
