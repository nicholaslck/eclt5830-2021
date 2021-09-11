var net = require('net');

var server = net.createServer(function(socket) {
  socket.setEncoding('utf8');
  socket.on('data', function(data) {
    console.log(data)
  })

	socket.write('Echo server\r\n');
  socket.end('disconnect client')
});

server.listen(1337, '127.0.0.1');