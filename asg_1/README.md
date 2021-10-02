# ECLT5830 - Assignment 1

## Assignment Policy

1. You are welcome to reuse any source code from our lab section.
2. You are encouraged to discuss with peers, **BUT NOT** copying or sharing any source code
3. Plagiarism is heavily penalized. Do not attempt sharing code other than those given in labs. Please read this article carefully: http://www.cuhk.edu.hk/policy/academichonesty
4. You **MUST** include the following declaration on **EVERY** source file. Remember to update your information. No marks will be given if you do not.
```javascript
/**
 * ECLT5830 Network and Web Programming
 *
 * I declare that the assignment here submitted is original
 * except for source material explicitly acknowledged,
 * and that the same or closely related material has not been
 * previously submitted for another course.
 * I also acknowledge that I am aware of University policy and
 * regulations on honesty in academic work, and of the disciplinary
 * guidelines and procedures applicable to breaches of such
 * policy and regulations, as contained in the website.
 *
 * University Guideline on Academic Honesty:
 *   http://www.cuhk.edu.hk/policy/academichonesty/
 *
 * Student Name : xxx <fill in yourself>
 * Student ID   : xxx <fill in yourself>
 * Date         : yyyy/MM/dd <fill in yourself>
 */
```
5. Please put all source code under a single compressed file, named as `asg1_{Your SID}.zip` and submit it on the course site on Blackboard.

# Problem 1

> Please put all your source code about this problem under a folder named `problem_1`

In this problem, we are going to solves some scenarios by modifying the our `client.js` and `server.js` builded from the lab section. 

Make sure on both side, they **always** print their corresponding received message on the console. When client send value "close", the server should always end the connection. Please name you file as `client.js` and `server.js`. You should only submit one `client.js` and one `server.js`. **No third-party package** is allowed but you can write and import your own package if you needed.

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

> You may assume the input will either be "like" or "unlike" only at a moment of time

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

Download the zip file `asg1p2_base.zip` from Blackboard, extract them.You should see a HTML file and a CSS file, modify them to fullfil the following requirements.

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

