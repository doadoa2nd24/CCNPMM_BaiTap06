const mongoose = require("mongoose");

const novelSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true }, 
    coverImage: { type: String, default: "" },
    chapters: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// cho phép tìm kiếm nhanh theo tiêu đề, tác giả, thể loại
novelSchema.index({ title: "text", author: "text", genre: "text" });

module.exports = mongoose.model("Novel", novelSchema);
