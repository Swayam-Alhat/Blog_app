import { Router } from "express";
import path from "path";
import multer from "multer";
import Blog from "../models/blog.models.js";

const blogRouter = Router();

// multer configurations
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/coverImages"));
  },
  filename: function (req, file, cb) {
    const fileName = Date.now() + "-" + req.user.fullName + ".png";
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

// Routes starts here
blogRouter.get("/addBlog", (req, res) => {
  return res.render("addBlog", { user: req.user });
});

blogRouter.get("/:id", async (req, res) => {
  const blogId = req.params.id;
  const blog = await Blog.findById(blogId).populate("createdBy");
  return res.render("blog", { blog: blog });
});

blogRouter.post("/", upload.single("coverImage"), async (req, res) => {
  const user = req.user;
  const { title, body } = req.body;

  const blog = await Blog.create({
    title: title,
    body: body,
    coverImageURL: `/coverImages/${req.file.filename}`,
    createdBy: user._id,
  });

  return res.redirect(`/blog/${blog._id}`);
});

export default blogRouter;
