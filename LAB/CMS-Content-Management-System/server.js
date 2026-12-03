const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3016;
const DATA_FILE = path.join(__dirname, "data", "posts.json");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function readPosts() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
function writePosts(posts) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

app.get("/", (req, res) => {
  res.render("index", { posts: readPosts() });
});

app.get("/api/posts", (req, res) => {
  res.json(readPosts());
});

app.post("/api/posts", (req, res) => {
  const { title, category, status, author, body } = req.body;
  if (!title || !body) return res.status(400).json({ error: "Title and body are required" });
  const posts = readPosts();
  const post = {
    id: Date.now(),
    title,
    category: category || "General",
    status: status || "Draft",
    author: author || "Admin",
    body,
    updatedAt: new Date().toISOString()
  };
  posts.unshift(post);
  writePosts(posts);
  res.status(201).json(post);
});

app.put("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const posts = readPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx < 0) return res.status(404).json({ error: "Post not found" });
  posts[idx] = { ...posts[idx], ...req.body, updatedAt: new Date().toISOString() };
  writePosts(posts);
  res.json(posts[idx]);
});

app.delete("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const posts = readPosts().filter((p) => p.id !== id);
  writePosts(posts);
  res.json({ deleted: id });
});

app.listen(PORT, () => console.log(`CMS server running at http://localhost:${PORT}`));
