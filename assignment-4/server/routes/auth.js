const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const text = (value) => (typeof value === "string" ? value.trim() : "");

const session = (user) => ({
  token: jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" }),
  user: { name: user.name, email: user.email },
});

router.post("/register", async (req, res, next) => {
  try {
    const name = text(req.body?.name);
    const email = text(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!name || !EMAIL_REGEX.test(email) || password.length < 6) {
      return res.status(400).json({ message: "Enter a name, a valid email and a password of 6+ characters" });
    }
    if (await User.findOne({ email })) {
      return res.status(409).json({ message: "This email is already registered" });
    }
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
    res.status(201).json(session(user));
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const email = text(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }
    res.status(200).json(session(user));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
