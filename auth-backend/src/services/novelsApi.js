// src/services/novelsApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/novels", // chỉnh nếu backend khác port
});

export const fetchNovelsPaged = (params) => API.get("/", { params }).then(r => r.data);
export const fetchGenres = () => API.get("/genres").then(r => r.data);
export const fetchAuthors = () => API.get("/authors").then(r => r.data);
export const createNovel = (payload) => API.post("/", payload).then(r => r.data);
