# ECLT5830 - Lab 0

# Setup Development Environment
Welcome to our first lab. This lab is focusing to help you setup and get familiar into javascript development environment. As a programmer, it is important that we have a comfortable and convenient environment for coding. We code to solve problems, so it is always better that we have less thing to distract us from the problems. It would be perfect that your code could run on any places exactly without any concerns. Unfortunately, that's not the case in our real world. Code might behaves differently under different platforms or machines. Therefore, it is good that we prepare our environment earlier and get used to it before jump into coding

## 1. Install Visual Studio Code
First, every programmer needs an editor to code.
In this course, we use Visual Studio Code(*vscode*), an open source editor. It is fast, light and extensible. It contains lots of convenient features to assist us. Also you may install extra extensions to help get you on-board to different platforms (e.g. Java, Python, Javascript, Golang, Docker etc.) 

*P.S. You may use other editor if you found them more comfortable.*

Download and install Visual Studio Code: https://code.visualstudio.com/Download/

## 2. Install NodeJS
Second, we will run our javascript code on NodeJS engine.
Download and install NodeJS: https://nodejs.org/en/download/

Please choose LTS version and download the installer. Run the installer and follow the instructions. Make sure the version is ***14.x.x***, we will use this NodeJS version for assignment marking.

![node install page](./img/nodejs_download.png)

---
# Hello World
**Hello world** is an important program for every programmer. It lits the first flame when you step into a new environment.

Now let's do it step-by-step to create your first NodeJS hello world program on visual studio code!

1. Create a folder somewhere in your computer, named `eclt5380_lab_0`.
   It is always a good practice to keep all source file in one place, It's easy to manage and avoids messy file management.

2. Click `open` in the welcoming screen in Visual Studio Code to open the File Finder dialog
3. Select the `eclt5380_lab_0` folder, click `Open`
4. Now you have opened a folder and this folder will be your *workspace*. All of your files/folders created inside vscode will stay inside this folder. You should see something like this
   
   ![vscode open folder](./img/vscode_open_folder.png)

5. The folder is empty. Let's create a new javascript file named `helloworld.js`
   
   ![vscode new file](./img/vscode_new_file.png)
   
   ![vscode name new file](./img/vscode_name_new_file.png)

6. Open the file `helloworld.js` and paste the following code into it
   ```javascript
   const message = "hello world";
   console.log(message);
   ```
   It should look like this
   
   ![vscode hello world](./img/vscode_helloworld.png)

7. The code is ready, we should run it while it's still hot! Open the terminal by `` Control + ` `` or open it from the menu
   
   ![vscode open terminal](./img/vscode_open_terminal.png)

8. You should see a terminal panel at the bottom. It is the same as your system command line terminal. If your are using Mac then it is `Terminal`, if you are using Windows then it is `cmd`
   
   ![vscode terminal](./img/vscode_terminal.png)

9. Type the following command to run the `helloworld.js` on NodeJS engine
    ```bash
    node helloworld.js
    ```
10. Now you should see the message is printed on the console. Hurray! You have built you first hello world program on NodeJS!
    
    ![vscode console print](./img/vscode_console_print.png)

## What have we done?
- We created the workspace for our coding
- We created a new source code file `helloworld.js`
- We opened the integrated terminal panel inside vscode
- We ran the javascript file on NodeJS engine ✌️

---

# Hello from the other side

Lets create a simple client-server program, which client can say "hello" to server
1. Create two files `client.js` and `server.js`
   
2. Paste the following code into `server.js`
   ```javascript
    const net = require("net");

    const server = net.createServer(function (socket) {
      // TODO: (a) code here to handle connections
    });

    server.listen(3000, "127.0.0.1", function () {
      console.log("opened server on:", server.address());
    });
   ```
   The code above creates a server that listening on `localhost` port `3000`. Package `net` is a module that come with NodeJS. `net.createServer()` is an API call that create the server, it takes a function, which handles incoming traffic, as parameter.

3. Paste the following code into `client.js`
   ```javascript
    var net = require('net');
    var client = new net.Socket();
    client.connect(3000, '127.0.0.1', function() {
      // TODO: (b) code here to perform action after the connection is made.
    });
   ```
   The code above establish a connection to server, which are listening on `localhost:3000`

4. Lets run both files and see what will happen. You may split the terminal panel into 2 by clicking the `split` button
   
   ![vscode terminal split](./img/vscode_split_button.png)

   ![vscode run server client](./img/nodejs_client_server.png)

5. There are still nothing coming out from this two program. There are two tasks we need to do:
   - Server has to print out the received message.
   - Client has to send message after connection is made.

6. Below `// TODO: (a)` , add the following lines into the function.
   ```javascript
    socket.setEncoding('utf8');
    socket.on('data', function(data) {
      console.log(data);
      socket.end();
    })
   ```
   The code above first set the encoding to `utf8`. Since the incoming data are encoded usually, so we need to decode them in order to understand them. When there are incoming data arrived to the server, a `data` event is emitted. `socket.on('data')` is an event listener listening on `data` event. We put an handler inside so that the server will print out the incoming data.
  
7. Below `// TODO: (b)` , add the following lines into the function
   ```javascript
   client.write('Hello server! this is client.');
   ```
   Once the connection is established, client simply send the message to server.

8. Now try to run both program again, first start the `server.js`, then start the `client.js`. You should see the following output.
   
   ![nodejs greeting](./img/nodejs_greeting.png)

9. You made it! Your client are able to greeting with your server!

## What have we done?
- We first created a server that listen on `localhost:3000`
- We made the server to print out whatever message it received.
- We then created a client that connect to the server by specify the `host` and `port`
- We made the client send a "hello" message immediately after connection.
   
## Complete Sample

![complete sample](./img/complete_sample.png)

---
# Reference
- User Interface of VSCode
  - https://code.visualstudio.com/docs/getstarted/userinterface
- Net API documentation
  - https://nodejs.org/dist/latest-v14.x/docs/api/net.html