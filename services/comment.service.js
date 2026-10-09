const Comment = require("../model/Comment.model");

// Create a comment
exports.createComment = async (commentData) => {
const comment = await Comment.create({
first_name: commentData.first_name,
last_name: commentData.last_name,
body: commentData.body,
title: commentData.title,
clap: 0,
unclap: 0,
});

return comment;
};

// Get a comment by ID
exports.getCommentById = async (commentId) => {
const comment = await Comment.findById(commentId);

if (!comment) {
const error = new Error("Comment not found.");
error.statusCode = 404;
throw error;
}

return comment;
};

// Get all comments
exports.getAllComments = async () => {
return await Comment.find();
};

// Delete a comment
exports.deleteComment = async (commentId) => {
const comment = await Comment.findByIdAndDelete(commentId);

if (!comment) {
const error = new Error("Comment not found.");
error.statusCode = 404;
throw error;
}

return comment;
};

// Update a comment
exports.updateComment = async (commentId, updateData) => {
const comment = await Comment.findById(commentId);

if (!comment) {
const error = new Error("Comment not found.");
error.statusCode = 404;
throw error;
}

const allowedFields = [
"first_name",
"last_name",
"body",
"title",
"clap",
"unclap",
];

for (const field of allowedFields) {
if (updateData[field] !== undefined) {
comment[field] = updateData[field];
}
}

await comment.save();

return comment;
};

// Increment a comment's clap count
exports.clapComment = async (commentId) => {
const comment = await Comment.findByIdAndUpdate(
commentId,
{ $inc: { clap: 1 } },
{ new: true, runValidators: true }
);

if (!comment) {
const error = new Error("Comment not found.");
error.statusCode = 404;
throw error;
}

return comment;
};

// Increment a comment's unclap count
exports.unclapComment = async (commentId) => {
const comment = await Comment.findByIdAndUpdate(
commentId,
{ $inc: { unclap: 1 } },
{ new: true, runValidators: true }
);

if (!comment) {
const error = new Error("Comment not found.");
error.statusCode = 404;
throw error;
}

return comment;
};
