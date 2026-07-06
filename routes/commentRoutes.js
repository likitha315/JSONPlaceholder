const express = require("express");
const router = express.Router();

const {
  getComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

// Get all comments
router.get("/", getComments);

// Get comment by ID
router.get("/:id", getCommentById);

// Create comment
router.post("/", createComment);

// Update comment
router.put("/:id", updateComment);

// Delete comment
router.delete("/:id", deleteComment);

module.exports = router;