const express = require("express");
const multer = require("multer");
const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ================= MULTER STORAGE =================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


// ================= CREATE BLOG =================
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, content } = req.body;

      const blog = await Blog.create({
        title,
        content,
        image: req.file ? req.file.path : "",
        author: req.user,
      });

      res.json(blog);
    } catch (err) {
      res.status(500).json({ msg: "Error creating blog" });
    }
  }
);


// ================= GET ALL BLOGS =================
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name");
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching blogs" });
  }
});


// ================= GET SINGLE BLOG BY ID (VERY IMPORTANT) =================
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name");

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    res.json(blog);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching blog" });
  }
});


// ================= UPDATE BLOG =================
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, content } = req.body;

      const blog = await Blog.findById(req.params.id);

      if (!blog) return res.status(404).json({ msg: "Blog not found" });

      if (blog.author.toString() !== req.user)
        return res.status(403).json({ msg: "Not allowed" });

      blog.title = title;
      blog.content = content;

      if (req.file) {
        blog.image = req.file.path;
      }

      await blog.save();
      res.json(blog);
    } catch (err) {
      res.status(500).json({ msg: "Error updating blog" });
    }
  }
);


// ================= DELETE BLOG =================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    if (blog.author.toString() !== req.user)
      return res.status(403).json({ msg: "Not allowed" });

    await blog.deleteOne();
    res.json({ msg: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting blog" });
  }
});


module.exports = router;
