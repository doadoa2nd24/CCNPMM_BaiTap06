// src/controllers/novelController.js
const Novel = require("../models/Novel");

// GET /api/novels/search
exports.searchNovels = async (req, res) => {
  try {
    const {
      q,           // keyword
      author,      // author filter
      minChapters,
      maxChapters,
      hasCover,
      page = 1,
      limit = 20,
      sort = "createdAt" // or "-createdAt"
    } = req.query;

    const filter = {};

    // fuzzy search (regex) trên title + author + description
    if (q) {
      const regex = new RegExp(escapeRegex(q), "i");
      filter.$or = [
        { title: { $regex: regex } },
        { author: { $regex: regex } },
        { description: { $regex: regex } }
      ];
    }

    if (author) {
      filter.author = { $regex: new RegExp(escapeRegex(author), "i") };
    }

    if (minChapters || maxChapters) {
      filter.chapters = {};
      if (minChapters) filter.chapters.$gte = Number(minChapters);
      if (maxChapters) filter.chapters.$lte = Number(maxChapters);
    }

    if (hasCover === "true") {
      filter.coverImage = { $ne: "" };
    } else if (hasCover === "false") {
      filter.coverImage = "";
    }

    const skip = (Number(page) - 1) * Number(limit);

    const total = await Novel.countDocuments(filter);
    const novels = await Novel.find(filter)
      .sort(sort.startsWith("-") ? { [sort.slice(1)]: -1 } : { [sort]: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      results: novels
    });
  } catch (err) {
    console.error("searchNovels error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// helper: escape regex special chars
function escapeRegex(text) {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}
