const Post = require("../model/Post.model");

// Check whether a post title already exists
const ensureUniqueTitle = async (title, excludePostId = null) => {
const query = { title };

if (excludePostId) {
query._id = { $ne: excludePostId };
}

const existingPost = await Post.findOne(query);

if (existingPost) {
const error = new Error("A post with this title already exists.");
error.statusCode = 409;
throw error;
}
};

// Admin creates a post
exports.createAdminPost = async (postData) => {
await ensureUniqueTitle(postData.title);

const post = await Post.create({
first_name: postData.first_name,
last_name: postData.last_name,
title: postData.title,
body: postData.body,
category: postData.category,
author_img: postData.author_img || "",
image: postData.image || "",
clap: 0,
unclap: 0,
comment: 0,
});

return post;
};

// User creates a post
exports.createPost = async (postData) => {
await ensureUniqueTitle(postData.title);

const post = await Post.create({
first_name: postData.first_name,
last_name: postData.last_name,
title: postData.title,
body: postData.body,
category: postData.category,
author_img: postData.author_img || "",
image: postData.image || "",
clap: 0,
unclap: 0,
comment: 0,
});

return post;
};

// Get a post by ID
exports.getPostById = async (postId) => {
const post = await Post.findById(postId);

if (!post) {
const error = new Error("Post not found.");
error.statusCode = 404;
throw error;
}

return post;
};

// Get all posts
exports.getAllPosts = async () => {
return await Post.find();
};

// Delete a post
exports.deletePost = async (postId) => {
const post = await Post.findByIdAndDelete(postId);

if (!post) {
const error = new Error("Post not found.");
error.statusCode = 404;
throw error;
}

return post;
};

// Update a post
exports.updatePost = async (postId, updateData) => {
const post = await Post.findById(postId);

if (!post) {
const error = new Error("Post not found.");
error.statusCode = 404;
throw error;
}

if (
updateData.title !== undefined &&
updateData.title !== post.title
) {
await ensureUniqueTitle(updateData.title, postId);
}

const allowedFields = [
"first_name",
"last_name",
"title",
"body",
"category",
"author_img",
"image",
];

for (const field of allowedFields) {
if (updateData[field] !== undefined) {
post[field] = updateData[field];
}
}

await post.save();

return post;
};

// Increment a post's clap count
exports.clapPost = async (postId) => {
const post = await Post.findByIdAndUpdate(
postId,
{ $inc: { clap: 1 } },
{ new: true, runValidators: true }
);

if (!post) {
const error = new Error("Post not found.");
error.statusCode = 404;
throw error;
}

return post;
};

// Increment a post's unclap count
exports.unclapPost = async (postId) => {
const post = await Post.findByIdAndUpdate(
postId,
{ $inc: { unclap: 1 } },
{ new: true, runValidators: true }
);

if (!post) {
const error = new Error("Post not found.");
error.statusCode = 404;
throw error;
}

return post;
};
