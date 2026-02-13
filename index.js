const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const passport = require("passport");
const session = require("express-session");
require("dotenv").config();

const app = express();

/* ========================
   1️⃣ CORS CONFIG (IMPORTANT)
======================== */

const allowedOrigins = [
  "http://localhost:5173",
  "https://servocci.org",
  "https://www.servocci.org"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

/* ========================
   2️⃣ MIDDLEWARE
======================== */

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || "servocci_secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === "production", // HTTPS only in prod
    httpOnly: true
  }
}));

app.use(passport.initialize());
app.use(passport.session());

require("./config/passport");

/* ========================
   3️⃣ ROUTES
======================== */

app.use("/api/auth", require("./routes/authRoutes"));

/* ========================
   4️⃣ DATABASE + SERVER
======================== */

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log(err));
