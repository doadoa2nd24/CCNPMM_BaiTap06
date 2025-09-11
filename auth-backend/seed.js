// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Novel = require('./src/models/Novel');

const novels = [
  { title: "Doraemon", author: "Fujiko F. Fujio", coverImage: "https://picsum.photos/seed/doraemon/400/600", chapters: 1200, genre: "Hài hước" },
  { title: "One Piece", author: "Eiichiro Oda", coverImage: "https://picsum.photos/seed/onepiece/400/600", chapters: 1100, genre: "Phiêu lưu" },
  { title: "Dragon Ball", author: "Akira Toriyama", coverImage: "https://picsum.photos/seed/dragonball/400/600", chapters: 519, genre: "Hành động" },
  { title: "Naruto", author: "Masashi Kishimoto", coverImage: "https://picsum.photos/seed/naruto/400/600", chapters: 700, genre: "Hành động" },
  { title: "Bleach", author: "Tite Kubo", coverImage: "https://picsum.photos/seed/bleach/400/600", chapters: 686, genre: "Hành động" },
  { title: "Death Note", author: "Tsugumi Ohba", coverImage: "https://picsum.photos/seed/deathnote/400/600", chapters: 108, genre: "Tâm lý" },
  { title: "Attack on Titan", author: "Hajime Isayama", coverImage: "https://picsum.photos/seed/aot/400/600", chapters: 139, genre: "Giả tưởng" },
  { title: "Fullmetal Alchemist", author: "Hiromu Arakawa", coverImage: "https://picsum.photos/seed/fma/400/600", chapters: 116, genre: "Phiêu lưu" },
  { title: "Thám tử lừng danh Conan", author: "Gosho Aoyama", coverImage: "https://picsum.photos/seed/conan/400/600", chapters: 1100, genre: "Trinh thám" },
  { title: "Harry Potter và Hòn đá Phù thủy", author: "J.K. Rowling", coverImage: "https://picsum.photos/seed/hp1/400/600", chapters: 17, genre: "Giả tưởng" },
  { title: "Người Hobbit", author: "J.R.R. Tolkien", coverImage: "https://picsum.photos/seed/hobbit/400/600", chapters: 19, genre: "Giả tưởng" },
  { title: "Đại gia Gatsby", author: "F. Scott Fitzgerald", coverImage: "https://picsum.photos/seed/gatsby/400/600", chapters: 9, genre: "Phiêu lưu" },
  { title: "1984", author: "George Orwell", coverImage: "https://picsum.photos/seed/1984/400/600", chapters: 24, genre: "Tâm lý" },
  { title: "Kiêu hãnh và Định kiến", author: "Jane Austen", coverImage: "https://picsum.photos/seed/pride/400/600", chapters: 61, genre: "Ngôn tình" },
  { title: "Giết con chim nhại", author: "Harper Lee", coverImage: "https://picsum.photos/seed/mockingbird/400/600", chapters: 31, genre: "Kinh dị" },
  { title: "Thế giới mới tươi đẹp", author: "Aldous Huxley", coverImage: "https://picsum.photos/seed/bravenew/400/600", chapters: 18, genre: "Tâm lý" }
];

(async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error("Error: MONGODB_URI not found in .env");
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Kết nối MongoDB Atlas thành công");

    await Novel.deleteMany({});
    console.log("Đã xóa dữ liệu cũ trong collection Novel");

    const inserted = await Novel.insertMany(novels);
    console.log(` Đã thêm ${inserted.length} truyện mới.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
})();
