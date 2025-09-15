import express from "express";
import path from "path";
import userRouter from "./routes/user.routes.js";
import connectToDB from "./database/connect.js";
import staticRouter from "./routes/static.routes.js";
import cookieParser from "cookie-parser";
import checkForAuthCookie from "./middlewares/auth.middlewares.js";
import blogRouter from "./routes/blog.routes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // middleware needed when we are using cookies.
app.use(express.static(path.resolve("./public"))); //To serve static files such as images, CSS files, and JavaScript files, use the express.static built-in middleware function in Express.

// custom middleware. it general purpose middleware. (i.e Execute for each request)
// general purpose Middlware. Very IMP as it avoid repeatations of code.
app.use(checkForAuthCookie("token"));

// Routes
app.use("/", staticRouter);
app.use("/user", userRouter);
app.use("/blog", blogRouter);

// Connect to DB , then listen to port
connectToDB()
  .then(() => {
    app.listen(PORT, () => console.log("Server started..."));
  })
  .catch((error) => {
    console.log("DB error:", error.message);
  });
