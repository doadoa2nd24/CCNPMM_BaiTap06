import React, { useEffect, useState } from "react";

export default function Home() {
  const [novels, setNovels] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // state cho tìm kiếm và filter
  const [search, setSearch] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");

  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);

  const fetchNovels = async (pageNumber, reset = false) => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        page: pageNumber,
        limit: 8,
        search,
        author,
        genre,
      });
      const res = await fetch(`http://localhost:3000/api/novels?${query}`);
      const data = await res.json();

      if (Array.isArray(data.novels)) {
        if (reset) {
          setNovels(data.novels); // khi bấm tìm thì reset list
        } else {
          setNovels((prev) => [...prev, ...data.novels]);
        }
        setTotalPages(data.totalPages);
      }
    } catch (err) {
      console.error("Lỗi gọi API:", err);
    }
    setLoading(false);
  };

  // gọi API authors + genres để fill dropdown
  const fetchFilters = async () => {
    const a = await fetch("http://localhost:3000/api/novels/authors");
    setAuthors(await a.json());
    const g = await fetch("http://localhost:3000/api/novels/genres");
    setGenres(await g.json());
  };

  useEffect(() => {
    fetchNovels(page);
    fetchFilters();
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    fetchNovels(1, true);
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Danh sách tiểu thuyết</h1>

      {/* Thanh tìm kiếm & lọc */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Tìm theo tên, tác giả, thể loại..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded border w-full md:w-1/3"
        />
        <select
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="px-3 py-2 rounded border"
        >
          <option value="">-- Tất cả tác giả --</option>
          {authors.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="px-3 py-2 rounded border"
        >
          <option value="">-- Tất cả thể loại --</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Tìm kiếm
        </button>
      </div>

      {/* Grid novels */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {novels.map((novel) => (
          <div
            key={novel._id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition p-4"
          >
            <img
              src={novel.coverImage}
              alt={novel.title}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-lg font-semibold mt-2">{novel.title}</h2>
            <p className="text-sm text-gray-500">Tác giả: {novel.author}</p>
            <p className="text-sm text-gray-600">{novel.chapters} chương</p>
            <p className="text-sm text-blue-600 font-medium mt-1">
              Thể loại: {novel.genre || "Chưa rõ"}
            </p>
          </div>
        ))}
      </div>

      {/* Nút xem thêm */}
      {page < totalPages && (
        <div className="text-center mt-6">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Đang tải..." : "Xem thêm"}
          </button>
        </div>
      )}
    </div>
  );
}
