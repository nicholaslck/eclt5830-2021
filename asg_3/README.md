# ECLT5830 - Assignment 3

## Assignment Policy

1. You are welcome to reuse any source code from our lab section.
2. You are encouraged to discuss with peers, **BUT NOT** copying or sharing any source code
3. Plagiarism is heavily penalized. Do not attempt sharing code other than those given in labs. Please read this article carefully: http://www.cuhk.edu.hk/policy/academichonesty
4. You **MUST** include the following declaration on all source files. Remember to update your information. No marks will be given if you do not.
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
5. Please put all source code under a single compressed file, named as `asg3_{Your SID}.zip` and submit it on the course site on Blackboard.
6. No Extra third-party library, excepted for those provided, is allowed to use in this assignment.

----

# Prerequisite
1. NodeJS with version 14.x.x
2. Create a database cluster on MongoDB Atlas ( Free tier )
3. Create a database user with readwrite access but not admin access
4. Download a zip file `asg3_base.zip` from Blackboard, this will be your skeleton code to start on.
5. Run the following command to install `express` and `mongodb`
```sh 
npm install
```

# Abstract
API is one of the most important concepts in web development. It defines how services communicate with each other. In this assignment, we are going to build a simple API server, which serves contents from MongoDB, using express.js

# Problem 1 

## a.) 10%
Create a database on Atlas, named `my_asg3_db`. Inside this database, there should be a collection named `posts`

## b.) 10%
Create a user name with your student id with "s" as prefix and password `1qaz2wsx`. 
E.g. If you student id is 1155123456, create a username `s1155123456`, password `1qaz2wsx`
This user should have read/write access to all collections in database `my_asg3_db`. Submit the MongoDB Compass connection url.

## c.) 10%
Create a user name with your student id with "s" as prefix, "_read" as postfix and password `1qaz2wsx`. 
E.g. If you student id is 1155123456, create a username `s1155123456_read`, password `1qaz2wsx`
This user should have read only access to all collections in database `my_asg3_db`. Submit the MongoDB Compass connection url.

## d.) 10%
Import the file `data_import.json`, which extracted from `asg3_base.zip`, to database collection `posts`

For problem 1, you should submit a text file name `connection.txt`, inside it should look like this
```txt
1b: mongodb+srv://<username>:<password>@cluster-asg3.sov42.mongodb.net/test
1c: mongodb+srv://<username>:<password>@cluster-asg3.sov42.mongodb.net/test
```

# Problem 2
We have created our database, now we will modify `server.js` and create our API server. For development, you may connect your server and your Mongodb database using the account you created on **1b)**. Or you may create a new database, not named `my_asg3_db`, and play along with it. You can use Postman, browser or curl to test your server. 

We will grade your server using Postman to send requests. And we will grade your server using our own Atlas database. The schema of documents will be exactly same as `data_import.json`

## a.) 10%
GET http://server_address/posts

When the server receives this request, it should look for all documents in database collection `posts`. Then simply returns the array of objects in json. Close your database connection at the end.

## b.) 18%
GET http://server_address/posts?key=value

When the server receives this request, it should look for documents matched the corresponding filter params in database collection `posts`. Then returns the array of objects in json. Close your database connection at the end.

E.g. 
> GET http://server_address/posts?title=Do%20you%20like%20drawing%3F 

Should return documents with title equal to "Do you like drawing?"

The `key` and the `value` can be any input. There could be more than one key in the parameters. 

E.g.
> GET http://server_address/posts?title=abc&description=efg

Return documents which match all key/values filters.


If no document matched in the database, return an empty array to the client. Make sure only return documents if the value is exactly matched.

## c.) 24%
GET http://server_address/posts/post_id

When the server receives this request, it should look for documents, where `post_id` equals to object id, in database collection `posts`. Then returns a single document in json. Hint: try to use `ObjectId()` Close your database connection at the end. If no document is found. return an empty JSON object.

## d.) 8%
POST http://server_address/posts

When the server receives this request, it should insert a new document to database. The inserting data should come from client request. You may assume the request is always correct and in JSON format. Once data is inserted, return the new object id of the inserted document to the client. Close your database connection at the end.

You may test your result using the following curl
```sh
curl --location --request POST 'http://localhost:3001/posts' \
--header 'Content-Type: application/json' \
--data-raw '{
    "title": "Inserting a new memory",
    "description": "What a wonderful world",
    "contents": "The content and function of dreams have been a topic of scientific, philosophical and religious interest throughout recorded history."
}'
```

Submit your work for problem 2 in `server.js`

Therefore, you should be the following files only in your compressed submission file `asg3_{Your SID}.zip`.
```sh
asg3_{Your SID}
|
|-- connection.txt
|-- server.js
|-- package.json
|-- package-lock.json
```

Please DON'T include `node_modules/` folder into the compressed file.






