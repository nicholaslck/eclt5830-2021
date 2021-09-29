# ECLT5830 - Assignment 1

## Assignment Policy


# Problem 1
In this problem, we are going to solves some scenarios by modifying the our `client.js` and `server.js` builded from the lab section. 

Make sure on both side, they **always** print their corresponding received message on the console. Please name you file as `client.js` and `server.js`. You should only submit one `client.js` and one `server.js`. No third-party package is allowed but you can write and import your own package if you needed.

## a.) 15%
In our lab section, we learned to build a client-server communication. In stead of "hard-code" the "hello" message inside the code, our `client.js` must learn to take argument inputs. Now let's modify it such that 

- The client takes an input "hello"
- The client sends the input value to server
- The server return "world" to client

Example:
 
client:
```bash
> node client.js hello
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
> node client_b.js 1 2 3 4 5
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
> node client_c.js like
{"total_likes":1}
> node client_c.js like
{"total_likes":2}
> node client_c.js unlike
{"total_likes":1}
> node client_c.js unlike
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
Given a provided HTML file and CSS file, modify them to fullfil the following requirements.

## a.)
Import the CSS file into HTML using relative path.

## b.)
<!-- TODO:  -->