# ECLT5830 - Assignment 2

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
5. Please put all source code under a single compressed file, named as `asg2_{Your SID}.zip` and submit it on the course site on Blackboard.

# Prerequisite
1. NodeJS with version 14.x.x
2. Download a zip file `asg2_base.zip` from Blackboard, this will be the data supplying to your website. 
3. Create a React project using `create-react-app`
4. Extract `asg2_base.zip`, move `post.json` into your project `src/` folder and move folder `img/` into your project `public/` folder
5. run `npm install bootstrap`

# Abstract
You are going to build a web blog with React. It displays the blog thumbnails in grid layout and shows the post content when thumbnails are clicked.

# Problem 1 
In this problem, we will create and build a basic layout of the web page first. The data is provided in the file `src/post.json`. Please DO NOT modify this file. Images are provided in `public/img/` folder.

The React components in the basic system are structured in this manner:

![](./img/component_tree.png)

You can create any new component and use them if you want to, but the above structure and components must be fulfilled.

## a.) 10%
`<Header />` should render a header with the following layout requirement:
1. The height of the header area is `80px`
2. The width of the header is the same as the browser viewport
3. The background color of the header is `#FFC765`
4. A vertical and horizontal center aligned `<h1>` title with font size `32px`, color `#2B1F9E`
5. The title is `Welcome to My Blog`

## b.) 40%
`<Main />` should render list of `<PostThumbnail />` with the following layout requirement:
1. The list is display in a 2-column grid, items are ordered from left to right, top to bottom.
2. The list have spacing `80px` to `<Header />`
3. All columns should share the same width. (hint: using `col` in Bootstrap grid system)
4. Rows are having a gap spacing `15px`

## c.) 20%
Each `<PostThumbnail />` should render a blog post thumbnail from provided data `post.json`. `post.json` contains an array of JSON object, each JSON object should be rendered by a `<PostThumbnail />`. `<PostThumbnail />` should fulfill the following layout requirement
1. All elements inside `<PostThumbnail />` are horizontally center aligned
2. An `<img>` which display image src `featureImageUrl` with width `300px`, height `180px` , object fit `cover`
3. An `<h2>` which display the post title `title` 
4. An `<p>` which display the post description `description`

Example:
![](./img/p1_example.png)

# Problem 2
In this problem, we display the post content after user click on any post thumbnails.

## a.) 25%
When the mouse clicked on a `<PostThumbnail />`, an fullscreen overlay component should be shown. The overlay component should fulfill the following layout requirement;
1. Width and height equals to the viewport
2. Background color `rgba(0, 0, 0, 0.8)`
3. Text is display in `white` background with margin `50px` to top, bottom, left, and right

## b.) 5%
When the mouse click on the dark background, the post content component should dismiss.

Example:
![](./img/p2_example.png)

# Reminders
1. Make sure your website can be launch by command `npm start` and accessible by `http://localhost:3000`
2. You may install and use third-party libraries if you wish.
3. Before zipping your whole project for submission, make sure:
   1. `package.json` included
   2. `package-lock.json` included
   3. `README.md` with declaration included
   4. `src/` included
   5. `public/` included
   6. `node_module/` **NOT** included

