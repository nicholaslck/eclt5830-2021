# ECLT5830 - Assignment 1

## Assignment Policy

1. You are encouraged to discuss with peers, **BUT
NOT** copying or sharing any source code
2. You are welcome to reuse any source code from our lab section.
3. Please submit all source code under a single compressed file, named as `asg1_{Your SID}.zip`


# Problem 1

> Please put all your source code about this problem under a folder named `problem_1`

In this problem, we are going to solves some scenarios by modifying the our `client.js` and `server.js` builded from the lab section. 

Make sure on both side, they **always** print their corresponding received message on the console. When client send value "close", the server should always end the connection. Please name you file as `client.js` and `server.js`. You should only submit one `client.js` and one `server.js`. No third-party package is allowed but you can write and import your own package if you needed.

## a.) 15%
In our lab section, we learned to build a client-server communication. In stead of "hard-code" the "hello" message inside the code, our `client.js` must learn to take argument inputs. Now let's modify it such that 

- The client takes an input "hello"
- The client sends the input value to server
- The server return "world" to client

Example:
 
client:
```bash
> node client.js
hello
world
```

server:
```bash
> node server.js
opened server on: { address: '127.0.0.1', family: 'IPv4', port: 3000 }
hello
```

## b.) 15%
Modify `server.js` such that, 
- The client takes an array of integer as input
- The client sends the input value to the server
- The server return the sum of the array

> You may assume the input number are always integer.
> 
> You may assume the input array are always non-empty
 
Example:

client:
```bash
> node client_b.js 
1 2 3 4 5
15
```

server:
```bash
> node server.js
opened server on: { address: '127.0.0.1', family: 'IPv4', port: 3000 }
1 2 3 4 5
```

## c.) 20%
Have you ever do like/unlike on Instagram? How can the number of likes remain the same even multiple account accessing the same post? That's because the data is stored on the server side, such that all clients are accessing the same source of truth. 

Modify `server.js` such that
- The client takes an input "like" or "unlike"
- The client sends the input value to the server
- The server will increment the `total_likes` by 1 if "like" is received
- The server will decrement the `total_likes` by 1 if "unlike" is received
- The server return the `total_likes` value in JSON object
  example:
  ```json
  {
    "total_likes": 1
  }
  ```
- Initially `total_likes` is 0
- `total_likes` must always greater or equal to 0

> You may assume the input will either be "like" or "unlike" at a moment of time

Example:

client:
```bash
> node client_c.js 
like
{"total_likes":1}
like
{"total_likes":2}
unlike
{"total_likes":1}
unlike
{"total_likes":0}
```

server:
```bash
> node server.js
opened server on: { address: '127.0.0.1', family: 'IPv4', port: 3000 }
like
like
unlike
unlike
```

---

# Problem 2

> Please put all your source code about this problem under a folder named `problem_2`

Given a provided HTML file and CSS file, modify them to fullfil the following requirements.

## a.) 5%
Import the file `index.css` into HTML using relative path.
You should see this layout if you open `index.html` in browser.

![](./img/Screenshot%202021-09-29%20at%2011.14.45%20PM.png)

## b.) 10%
Modify `index.css` such that the grids are in background color `#2399ff`.

## c.) 10%
Modify `index.css` such that when the mouse is hovering above each grid, the grid will enlarge in `scale 1.1`.

## d.) 25%

Modify `index.css` such that,

- For every grid which their number is odd number, change their background color to `#992200`.
- For every grid which their number is a multiple of 3, change their background color to `#19924a`.
- If a grid met both condition mentioned above, change their background color to `#19924a`.

