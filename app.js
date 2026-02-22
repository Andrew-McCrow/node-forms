const express = require("express");
const path = require("path");
const { body, validationResult } = require("express-validator");

// dummy data
const messages = [
  {
    message: "Hi there!",
    username: "Amando",
    added: new Date(),
  },
  {
    message: "Hello World!",
    username: "Charles",
    added: new Date(),
  },
];

// express app
const app = express();

// listen for requests
app.listen(8080);

// register view engine
app.set("view engine", "ejs");
// app.set('views', 'myviews');

// static files - middleware
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// middleware to parse form data
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index", { title: "Home", messages });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

app.get("/new", (req, res) => {
  res.render("form", { title: "Create a new message" });
});

app.post(
  "/new",
  body("username").notEmpty().withMessage("Name is required"),
  body("message").notEmpty().withMessage("Message is required"),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors.array()); // add this temporarily to see the errors in the console
      return res.status(400).render("form", {
        title: "Create a new message",
        errors: errors.array(),
      });
    }
    const { message: messageText, username: messageUser } = req.body;
    messages.push({
      message: messageText,
      username: messageUser,
      added: new Date(),
    });
    res.redirect("/");
  },
);

// 404 page
app.use((req, res) => {
  res.status(404).render("404", { title: "404" });
});
