var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

const cron = require("node-cron");
const nodemailer = require("nodemailer");
const cors = require("cors");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var usersRouter = require("./routes/users");

var app = express();

cron.schedule("*/30 * * * * *", function () {
  console.log("running a task every 30 second");
  // sendMail();
});

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  cors({
    origin: "*",
  })
);

app.use("/", indexRouter);
app.use("/users", usersRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

function sendMail() {
  let mailTransporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "siddhinaik196@gmail.com",
      pass: "yeqa nrwv rnmm exnd",
    },
  });

  // Setting credentials
  let mailDetails = {
    from: "siddhinaik196@gmail.com",
    to: ["smsidnaik036@gmail.com"],
    subject: "⏰ Scheduled Task Executed – Cron Job Notification",
    text:
      "Hey there,\n\nThis is an automated notification to confirm that your scheduled cron job ran successfully.\n\n✅ Timestamp: " +
      new Date().toLocaleString(),
  };

  mailTransporter.sendMail(mailDetails, function (err, data) {
    if (err) {
      console.log("Error Occurs", err);
    } else {
      console.log("Email sent successfully");
    }
  });
}

module.exports = app;
