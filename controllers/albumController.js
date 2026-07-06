const Album = require("../models/Album");

// Get all albums
exports.getAlbums = async (req, res) => {
  try {
    const albums = await Album.find().populate("user", "name email");

    res.status(200).json({
      success: true,
      count: albums.length,
      data: albums,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get album by ID
exports.getAlbumById = async (req, res) => {
  try {
    const album = await Album.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    res.status(200).json({
      success: true,
      data: album,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Create album
exports.createAlbum = async (req, res) => {
  try {
    const album = await Album.create({
      title: req.body.title,
      image: req.file ? req.file.path : "",
      user: req.body.user,
    });

    res.status(201).json({
      success: true,
      message: "Album created successfully",
      data: album,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update album
exports.updateAlbum = async (req, res) => {
  try {
    const album = await Album.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        image: req.file ? req.file.path : req.body.image,
        user: req.body.user,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Album updated successfully",
      data: album,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete album
exports.deleteAlbum = async (req, res) => {
  try {
    const album = await Album.findByIdAndDelete(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Album deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};