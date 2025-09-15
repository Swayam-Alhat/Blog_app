import express from "express";
import Blog from "../models/blog.models.js";

const staticRouter = express.Router();

staticRouter.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render("home", { user: req.user, blogs: allBlogs });
});

staticRouter.get("/signup", (req, res) => {
  res.render("signup");
});

staticRouter.get("/signin", (req, res) => {
  res.render("signin");
});

staticRouter.get("/logout", (req, res) => {
  res.clearCookie("token").redirect("/");
});

export default staticRouter;
