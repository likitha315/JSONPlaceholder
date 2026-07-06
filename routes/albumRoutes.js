const express = require("express");
const router = express.Router();

const {
  getAlbums,
  getAlbumById,
  createAlbum,
  updateAlbum,
  deleteAlbum,
} = require("../controllers/albumController");

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// Public Routes
router.get("/", getAlbums);
router.get("/:id", getAlbumById);

// Protected Routes
router.post("/", auth, upload.single("image"), createAlbum);
router.put("/:id", auth, upload.single("image"), updateAlbum);
router.delete("/:id", auth, deleteAlbum);

module.exports = router;