import express from "express";
import User from "../models/user.models.js";
import multer from "multer";
import path from "path";

const userRouter = express.Router();

// multer configurations
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/userProfileImages"));
  },
  filename: function (req, file, cb) {
    const fileName = Date.now() + "-" + req.body.fullName + ".png";
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

// Routes starts here
userRouter.post("/signup", upload.single("profileImage"), async (req, res) => {
  try {
    console.log("post request succesfull");
    const { fullName, email, password } = req.body;

    if (req.file) {
      await User.create({
        fullName: fullName,
        email: email,
        password: password,
        profileImageURL: `/userProfileImages/${req.file.filename}`,
      });
    } else {
      await User.create({
        fullName: fullName,
        email: email,
        password: password,
        profileImageURL: "/profileImages/default_profile.png",
      });
    }

    console.log("User created...");
    return res.redirect("/");
  } catch (error) {
    console.log("Error:", error.message);
    return res.redirect("/");
  }
});

userRouter.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    // using custom mongoose function
    const token = await User.matchPasswordAndGenerateToken(email, password);
    return res.cookie("token", token).redirect("/");
  } catch (error) {
    console.log("Error while login. Error:", error.message);
    return res.render("signin", { error: error.message });
  }
});

export default userRouter;
