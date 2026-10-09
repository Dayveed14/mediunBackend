const postService = require("../services/post.service");

// Admin creates a post with optional image and author image
exports.createAdminPost = async (req, res, next) => {
try {
const files = req.files || {};

 
const postData = {
  first_name: req.body.first_name,
  last_name: req.body.last_name,
  title: req.body.title,
  body: req.body.body,
  category: req.body.category,

  author_img: files.author_img?.[0]
    ? `/uploads/${files.author_img[0].filename}`
    : "",

  image: files.image?.[0]
    ? `/uploads/${files.image[0].filename}`
    : "",
};

const post = await postService.createAdminPost(postData);

return res.status(201).json({
  status: 201,
  message: "Post created successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// User creates a post with an optional image
exports.createPost = async (req, res, next) => {
try {
const postData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
title: req.body.title,
body: req.body.body,
category: req.body.category,

 
  author_img: req.body.author_img || "",

  image: req.file
    ? `/uploads/${req.file.filename}`
    : "",
};

const post = await postService.createPost(postData);

return res.status(201).json({
  status: 201,
  message: "Post created successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// Get a single post
exports.getPostById = async (req, res, next) => {
try {
const post = await postService.getPostById(req.params.id);

 
return res.status(200).json({
  message: "OK",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// Get all posts
exports.getAllPosts = async (req, res, next) => {
try {
const posts = await postService.getAllPosts();

 
return res.status(200).json({
  status: 200,
  message: "OK",
  data: posts,
});
 

} catch (error) {
next(error);
}
};

// Delete a post
exports.deletePost = async (req, res, next) => {
try {
const post = await postService.deletePost(req.params.id);

 
return res.status(200).json({
  message: "Post deleted successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// Update a post
exports.updatePost = async (req, res, next) => {
try {
const updateData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
title: req.body.title,
body: req.body.body,
category: req.body.category,
};

 
if (req.file) {
  updateData.image = `/uploads/${req.file.filename}`;
}

const post = await postService.updatePost(
  req.params.id,
  updateData
);

return res.status(200).json({
  message: "Post updated successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// Clap for a post
exports.clapPost = async (req, res, next) => {
try {
const post = await postService.clapPost(req.params.postId);

 
return res.status(200).json({
  message: "Post clap count updated successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};

// Unclap a post
exports.unclapPost = async (req, res, next) => {
try {
const post = await postService.unclapPost(req.params.postId);

 
return res.status(200).json({
  message: "Post unclap count updated successfully.",
  data: post,
});
 

} catch (error) {
next(error);
}
};
