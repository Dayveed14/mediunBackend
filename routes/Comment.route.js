const express = require("express");
const router = express.Router();

const commentController = require("../controllers/comment.controller");

// Create a comment
router.post("/", commentController.createComment);

// Get all comments
router.get("/", commentController.getAllComments);

// Clap for a comment
router.put("/:commentId/clap", commentController.clapComment);

// Unclap a comment
router.put("/:commentId/unclap", commentController.unclapComment);

// Get a single comment by ID
router.get("/:id", commentController.getCommentById);

// Update a comment
router.put("/:id", commentController.updateComment);

// Delete a comment
router.delete("/:id", commentController.deleteComment);

module.exports = router;
