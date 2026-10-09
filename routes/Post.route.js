const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const postController = require("../controllers/post.controller");

// Admin creates a post with optional image and author image
router.post(
"/add",
upload.fields([
{ name: "image", maxCount: 1 },
{ name: "author_img", maxCount: 1 },
]),
postController.createAdminPost
);

// User creates a post
router.post(
"/",
upload.single("image"),
postController.createPost
);

// Get all posts
router.get("/", postController.getAllPosts);

// Clap for a post
router.put("/:postId/clap", postController.clapPost);

// Unclap a post
router.put("/:postId/unclap", postController.unclapPost);

// Get a single post
router.get("/:id", postController.getPostById);

// Update a post
router.put(
"/:id",
upload.single("image"),
postController.updatePost
);

// Delete a post
router.delete("/:id", postController.deletePost);

module.exports = router;
