# ECLT5830 - Assignment 4

## Assignment Policy

1. You are welcome to reuse any source code from our lab section.
2. You are encouraged to discuss with peers, **BUT NOT** copying or sharing any source code
3. Plagiarism is heavily penalized. Do not attempt sharing code other than those given in labs. Please read this article carefully: http://www.cuhk.edu.hk/policy/academichonesty
4. You **MUST** include the following declaration on file `README.md`. Remember to update your information. No marks will be given if you do not.
```md
# ECLT5830 Network and Web Programming
---

 I declare that the assignment here submitted is original
 except for source material explicitly acknowledged,
 and that the same or closely related material has not been
 previously submitted for another course.
 I also acknowledge that I am aware of University policy and
 regulations on honesty in academic work, and of the disciplinary
 guidelines and procedures applicable to breaches of such
 policy and regulations, as contained in the website.

 University Guideline on Academic Honesty:
   http://www.cuhk.edu.hk/policy/academichonesty/

 Student Name : xxx <fill in yourself>
 Student ID   : xxx <fill in yourself>
 Date         : yyyy/MM/dd <fill in yourself>

---
```
5. Please put all source code under a single compressed file, named as `asg4_{Your SID}.zip` and submit it to the course site on Blackboard.

----

# Prerequisite
1. NodeJS with version 14.x.x
2. Netlify personal account
3. Netlify CLI
4. Download `asg4_base.zip` from blackboard (optional)
5. Create a Netlify project, with name in format `{your_sid}_eclt5830_asg4`

`asg4_base.zip` is a demo project that shows you on how your React app can communicate to Netlify functions. Extract the project and run `netlify dev` inside. You should able to start the project.
You can start your work based on this project.

# Abstract
We are going to build a personal portfolio website, which consists of at least 3 pages: Home Page, Message Board, Post Page. Home Page is mainly for displaying all posts; Message Board allow users to leave messages and view others messages; Post Page is to display a detailed version of a post.  The site will be hosted on Netlify and open to the public.

# Problem 0

## a.) 5%
For all pages, there should be a navigation bar at the top of the screen which contains:

1. Website title (anything you think is interesting)
2. a button to navigate to Home page
4. a button to navigate to Message board

# Problem 1 

## Home Page

## a.) 10%
Home page should be accessable if the user is navigating to `https://{your_domain}/` or `https://{your_domain}/index`. If the user navigates to any non-existing path, redirect user to the Home page.

## b.) 10%
Home page should contains
    
1. Banner image with screen fullwidth (100vw)
2. Banner title above the banner image
3. List of posts (at least 5 posts)
   - Each post should have a title, description

## c.) 5%
When user click on a post, the website should navigates user to the Post Page with the corresponding post content.

# Problem 2

## Post page

## b.) 10%
The url format for Post page should be like this `https://{your_doman}/posts/{your_post_id}`. You can decide your own post id, e.g. a random hash or the post title itself, as long as it is unique.

## c.) 10%
Post page should contains
    
1. A back button redirect user to Home page
2. Title of the post in `<h1>`
3. Detail content (not the description) of the post in `<p>`

You are free to design how to store those post data. You may use or not use a database for this Problem 1 and 2. Also you can refer to the data format from assignment 2 or assignment 3. 

# Problem 3

## Message board

## a.) 5%
The url format for Message Board Page should be like this `https://{your_doman}/message-board`. 

## b.) 20%
The page should contains a form for user to leave messages, the form should include at least:

1. Email field, e.g. `<input type="email">`
2. Message field, e.g.`<input type="text">` 
3. Submit button

When the user fills in all informations and click the submit button. The message should appear in the list immediately.

## c.) 25%
Under the form, there should be an area to display a list of previous messages left by any users.
Each messages should include the 

1. user's email
2. user's messages
3. submission time in ISO format e.g. "2015-03-25T12:00:00Z"

The messages should be persistent, which means if the user reload the web page, the messages should be the same and none of them will be disappeared. New message should be append to the bottom of the list.

As we covered in Lab 5, you can use Netlify functions and MongoDB on this Problem 3.

---

At the end, include a text file name `domain.txt`. 
State your domain created on Netlify. Make sure your app is deployed in Production mode, not in development mode.

Zip your project in a compressed submission file `asg4_{Your SID}.zip`.

Please DON'T include `node_modules/` folder into the compressed file.






