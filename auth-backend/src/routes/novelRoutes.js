const express = require("express");
const Novel = require("../models/Novel");
const router = express.Router();

// API lấy danh sách tiểu thuyết có tìm kiếm + lọc
router.get("/", async (req, res) => {
  try {
    const { search = "", author = "", genre = "", page = 1, limit = 8 } = req.query;

    let query = {};

    // Nếu có từ khóa search => tìm theo title, author, genre
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        { genre: { $regex: search, $options: "i" } }
      ];
    }

    // Nếu lọc theo tác giả
    if (author) {
      query.author = { $regex: author, $options: "i" };
    }

    // Nếu lọc theo thể loại
    if (genre) {
      query.genre = { $regex: genre, $options: "i" };
    }

    const total = await Novel.countDocuments(query);

    const novels = await Novel.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.json({
      novels,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API lấy danh sách tác giả duy nhất
router.get("/authors", async (req, res) => {
  try {
    const authors = await Novel.distinct("author");
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API lấy danh sách thể loại duy nhất
router.get("/genres", async (req, res) => {
  try {
    const genres = await Novel.distinct("genre");
    res.json(genres);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
