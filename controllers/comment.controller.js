const commentService = require("../services/comment.service");

// Create a comment
exports.createComment = async (req, res, next) => {
try {
const commentData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
body: req.body.body,
title: req.body.title,
};

 
const comment = await commentService.createComment(commentData);

return res.status(201).json({
  status: 201,
  message: "Comment created successfully.",
  data: comment,
});
 

} catch (error) {
next(error);
}
};

// Get a single comment
exports.getCommentById = async (req, res, next) => {
try {
const comment = await commentService.getCommentById(req.params.id);

 
return res.status(200).json({
  message: "OK",
  data: comment,
});
 

} catch (error) {
next(error);
}
};

// Get all comments
exports.getAllComments = async (req, res, next) => {
try {
const comments = await commentService.getAllComments();

 
return res.status(200).json({
  status: 200,
  message: "OK",
  data: comments,
});
 

} catch (error) {
next(error);
}
};

// Delete a comment
exports.deleteComment = async (req, res, next) => {
try {
const comment = await commentService.deleteComment(req.params.id);

 
return res.status(200).json({
  message: "Comment deleted successfully.",
  data: comment,
});
 

} catch (error) {
next(error);
}
};

// Update a comment
exports.updateComment = async (req, res, next) => {
try {
const updateData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
body: req.body.body,
title: req.body.title,
clap: req.body.clap,
unclap: req.body.unclap,
};

 
const comment = await commentService.updateComment(
  req.params.id,
  updateData
);

return res.status(200).json({
  message: "Comment updated successfully.",
  data: comment,
});
 

} catch (error) {
next(error);
}
};

// Clap for a comment
exports.clapComment = async (req, res, next) => {
try {
const comment = await commentService.clapComment(
req.params.commentId
);

 
return res.status(200).json({
  message: "Comment clap count updated successfully.",
  data: comment,
});
 

} catch (error) {
next(error);
}
};

// Unclap a comment
exports.unclapComment = async (req, res, next) => {
try {
const comment = await commentService.unclapComment(
req.params.commentId
);

 
return res.status(200).json({
  message: "Comment unclap count updated successfully.",
  data: comment,
});
 

} catch (error) {
next(error);
}
};
