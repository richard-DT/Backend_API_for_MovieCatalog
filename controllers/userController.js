const bcrypt = require("bcrypt");
const User = require("../models/User");
const { createAccessToken } = require("../middleware/auth");

const SALT_ROUNDS = 8;

async function register(req, res, next) {
  try {
    const { email, password, isAdmin } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (req.body.id || req.body._id) {
      return res.status(400).json({ message: "Do not include id in request body" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = new User({
      email,
      passwordHash,
      isAdmin: !!isAdmin
    });

    await user.save();
    return res.status(201).json({ message: "Registered Successfully" });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = createAccessToken(user);
    return res.status(200).json({access: token});
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
